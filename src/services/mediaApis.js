/**
 * Multi-API Cultural Media & Knowledge Service for CultureCoach (Safari OS).
 * Every fetcher is independently cached (RAM + localStorage 24h TTL) and
 * in-flight deduplicated so sections stream progressively and preloads hit 0ms!
 */

import { cachedFetch } from './cache.js';

const WIKIMEDIA_HEADERS = {
  'User-Agent': 'CultureCoach/2.0 (contact@culturecoach.app)',
  'Api-User-Agent': 'CultureCoach/2.0 (contact@culturecoach.app)',
};

function cleanHtmlText(html) {
  if (!html || typeof html !== 'string') return '';
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function prettifyCommonsTitle(rawTitle) {
  if (!rawTitle) return 'Untitled Media';
  return rawTitle
    .replace(/^File:/i, '')
    .replace(/\.(webm|ogv|ogg|oga|mp4|mp3|wav|flac|jpg|jpeg|png|webp|tif|tiff)$/i, '')
    .replace(/^LL-Q\d+\([^)]+\)-[^-]+-/i, '')
    .replace(/_/g, ' ')
    .trim();
}

function parseWikipediaSections(extractText) {
  if (!extractText) return [];
  const rawParts = extractText.split(/\n(?=={2,3}\s*[^=]+={2,3}\s*\n)/);
  const sections = [];

  const ignoredHeadings = new Set([
    'see also',
    'references',
    'external links',
    'further reading',
    'notes',
    'bibliography',
    'sources',
    'notes et références',
    'voir aussi',
    'liens externes',
    'bibliographie',
    'annexes',
    'articles connexes',
  ]);

  for (let i = 0; i < rawParts.length; i++) {
    const part = rawParts[i].trim();
    if (!part) continue;

    const headingMatch = part.match(/^={2,3}\s*([^=]+?)\s*={2,3}\s*\n([\s\S]*)$/);
    if (headingMatch) {
      const title = headingMatch[1].trim();
      const body = headingMatch[2].trim();
      if (!body || body.length < 100 || ignoredHeadings.has(title.toLowerCase())) continue;
      sections.push({
        id: `sec-${i}`,
        title,
        paragraphs: body
          .split(/\n+/)
          .map((p) => p.trim())
          .filter((p) => p.length > 35)
          .slice(0, 6),
      });
    } else if (i === 0 && part.length > 80) {
      sections.push({
        id: 'sec-intro',
        title: 'Introduction',
        paragraphs: part
          .split(/\n+/)
          .map((p) => p.trim())
          .filter((p) => p.length > 35)
          .slice(0, 5),
      });
    }
  }

  return sections.filter((s) => s.paragraphs.length > 0);
}

/**
 * 1. WIKIPEDIA ACTION API (EN & FR) — Rich Cultural Texts & Essays
 */
export function fetchWikipediaCulturalTexts(countryMeta, lang = 'en', { forceRefresh = false } = {}) {
  return cachedFetch(
    `wiki_texts:${countryMeta.qid}:${lang}`,
    async () => {
      const wikiBase =
        lang === 'fr' ? 'https://fr.wikipedia.org/w/api.php' : 'https://en.wikipedia.org/w/api.php';
      const targetName = lang === 'fr' ? countryMeta.frName || countryMeta.name : countryMeta.name;

      const searchQuery =
        lang === 'fr' ? `intitle:Culture "${targetName}"` : `intitle:"Culture of" "${targetName}"`;
      let cultureTitle = null;

      try {
        const searchUrl = `${wikiBase}?action=query&list=search&srsearch=${encodeURIComponent(
          searchQuery
        )}&srlimit=3&format=json&origin=*`;
        const sRes = await fetch(searchUrl, { headers: WIKIMEDIA_HEADERS });
        if (sRes.ok) {
          const sJson = await sRes.json();
          const hits = sJson?.query?.search || [];
          const bestHit = hits.find((h) => h.title.toLowerCase().includes('culture'));
          if (bestHit) cultureTitle = bestHit.title;
        }
      } catch {
        // Proceed with country overview fallback
      }

      async function fetchExtractByTitle(title) {
        const url = `${wikiBase}?action=query&prop=extracts|info&inprop=url&explaintext=1&redirects=1&titles=${encodeURIComponent(
          title
        )}&format=json&origin=*`;
        const res = await fetch(url, { headers: WIKIMEDIA_HEADERS });
        if (!res.ok) return null;
        const json = await res.json();
        const pages = Object.values(json?.query?.pages || {});
        const page = pages.find((p) => !p.missing && p.extract);
        if (!page) return null;
        return {
          title: page.title,
          url: page.fullurl || `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,
          sections: parseWikipediaSections(page.extract),
        };
      }

      const [cultureArticle, countryArticle] = await Promise.all([
        cultureTitle ? fetchExtractByTitle(cultureTitle) : Promise.resolve(null),
        fetchExtractByTitle(targetName),
      ]);

      const chapters = [];
      if (cultureArticle && cultureArticle.sections.length > 0) {
        chapters.push(
          ...cultureArticle.sections.slice(0, 7).map((s, idx) => ({
            ...s,
            id: `culture-${idx}`,
            sourceTitle: cultureArticle.title,
            sourceUrl: cultureArticle.url,
            badge: lang === 'fr' ? 'CULTURE' : 'CULTURE ESSAY',
          }))
        );
      }

      if (countryArticle && countryArticle.sections.length > 0) {
        const intro = countryArticle.sections[0];
        if (intro) {
          chapters.unshift({
            ...intro,
            id: 'country-overview',
            title: lang === 'fr' ? `Aperçu — ${targetName}` : `Overview — ${targetName}`,
            sourceTitle: countryArticle.title,
            sourceUrl: countryArticle.url,
            badge: lang === 'fr' ? 'ENCYCLOPÉDIE' : 'OVERVIEW',
          });
        }

        const culturalKeywords =
          /(culture|art|music|musique|cuisine|gastronomie|history|histoire|literature|littérature|sport|society|société|religion|tradition|cinema|cinéma)/i;
        const extraSections = countryArticle.sections
          .slice(1)
          .filter((s) => culturalKeywords.test(s.title))
          .slice(0, chapters.length < 4 ? 5 : 2)
          .map((s, idx) => ({
            ...s,
            id: `country-extra-${idx}`,
            sourceTitle: countryArticle.title,
            sourceUrl: countryArticle.url,
            badge: lang === 'fr' ? 'HISTOIRE & SOCIÉTÉ' : 'CONTEXT',
          }));

        chapters.push(...extraSections);
      }

      const seenTitles = new Set();
      const uniqueChapters = chapters.filter((ch) => {
        const key = ch.title.toLowerCase();
        if (seenTitles.has(key)) return false;
        seenTitles.add(key);
        return true;
      });

      return {
        lang,
        cultureArticleUrl: cultureArticle?.url || countryArticle?.url || null,
        cultureArticleTitle: cultureArticle?.title || countryArticle?.title || targetName,
        chapters: uniqueChapters.slice(0, 9),
      };
    },
    { forceRefresh }
  );
}

/**
 * 2. WIKIMEDIA COMMONS VIDEO API — Playable Cultural Documentary & Dance Clips
 */
export function fetchCommonsVideos(countryMeta, { forceRefresh = false } = {}) {
  return cachedFetch(
    `commons_videos:${countryMeta.qid}`,
    async () => {
      const PLAYABLE_VIDEO_MIMES = new Set(['video/webm', 'video/ogg', 'video/mp4', 'application/ogg']);

      async function searchCommonsVideos(query, limit = 8) {
        const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
          query
        )}&gsrlimit=${limit}&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=640&format=json&origin=*`;
        const res = await fetch(url, { headers: WIKIMEDIA_HEADERS });
        if (!res.ok) return [];
        const json = await res.json();
        const pages = Object.values(json?.query?.pages || {});

        return pages
          .map((page) => {
            const info = page.imageinfo?.[0];
            if (!info || !PLAYABLE_VIDEO_MIMES.has(info.mime)) return null;
            if (/\.mpg$/i.test(info.url || '')) return null;
            const meta = info.extmetadata || {};
            return {
              id: page.pageid,
              title: prettifyCommonsTitle(page.title),
              url: info.url,
              thumbUrl: info.thumburl || null,
              mime: info.mime === 'application/ogg' ? 'video/ogg' : info.mime,
              duration: typeof info.duration === 'number' ? info.duration : null,
              description: cleanHtmlText(meta.ImageDescription?.value),
              artist: cleanHtmlText(meta.Artist?.value),
              license: cleanHtmlText(meta.LicenseShortName?.value) || 'Wikimedia Commons',
              commonsUrl:
                info.descriptionurl ||
                `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
            };
          })
          .filter(Boolean);
      }

      const culturalQuery = `"${countryMeta.name}" culture OR dance OR music OR festival OR heritage filetype:video`;
      let videos = await searchCommonsVideos(culturalQuery, 8);

      if (videos.length < 4) {
        const extra = await searchCommonsVideos(`"${countryMeta.name}" filetype:video`, 8);
        const seen = new Set(videos.map((v) => v.id));
        for (const item of extra) {
          if (!seen.has(item.id)) {
            seen.add(item.id);
            videos.push(item);
          }
        }
      }

      if (videos.length < 4 && countryMeta.frName && countryMeta.frName !== countryMeta.name) {
        const extraFr = await searchCommonsVideos(`"${countryMeta.frName}" filetype:video`, 6);
        const seen = new Set(videos.map((v) => v.id));
        for (const item of extraFr) {
          if (!seen.has(item.id)) {
            seen.add(item.id);
            videos.push(item);
          }
        }
      }

      return videos.slice(0, 6);
    },
    { forceRefresh }
  );
}

/**
 * 3. WIKIMEDIA COMMONS AUDIO API — Music, Anthems & Native Spoken Recordings
 */
export function fetchCommonsAudios(countryMeta, { forceRefresh = false } = {}) {
  return cachedFetch(
    `commons_audios:${countryMeta.qid}`,
    async () => {
      const PLAYABLE_AUDIO_MIMES = new Set([
        'audio/ogg',
        'application/ogg',
        'audio/mpeg',
        'audio/wav',
        'audio/x-wav',
        'audio/flac',
        'audio/mp4',
        'audio/webm',
      ]);

      async function searchCommonsAudio(query, categoryLabel, limit = 6) {
        const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
          query
        )}&gsrlimit=${limit}&prop=imageinfo&iiprop=url|mime|size|extmetadata&format=json&origin=*`;
        const res = await fetch(url, { headers: WIKIMEDIA_HEADERS });
        if (!res.ok) return [];
        const json = await res.json();
        const pages = Object.values(json?.query?.pages || {});

        return pages
          .map((page) => {
            const info = page.imageinfo?.[0];
            if (!info || !PLAYABLE_AUDIO_MIMES.has(info.mime)) return null;
            if (/\.midi?$/i.test(info.url || '')) return null;
            const meta = info.extmetadata || {};
            const isLinguaLibre = /^File:LL-/i.test(page.title);
            return {
              id: page.pageid,
              title: prettifyCommonsTitle(page.title),
              category: isLinguaLibre ? 'NATIVE VOICE' : categoryLabel,
              url: info.url,
              mime: info.mime === 'application/ogg' ? 'audio/ogg' : info.mime,
              duration: typeof info.duration === 'number' ? info.duration : null,
              description: cleanHtmlText(meta.ImageDescription?.value),
              artist: cleanHtmlText(meta.Artist?.value),
              license: cleanHtmlText(meta.LicenseShortName?.value) || 'Wikimedia Commons',
              commonsUrl:
                info.descriptionurl ||
                `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
            };
          })
          .filter(Boolean);
      }

      const musicQuery = `"${countryMeta.name}" anthem OR music OR song OR drum OR instrument OR traditional filetype:audio`;
      const generalQuery = `"${countryMeta.name}" filetype:audio`;

      const [musicClips, generalClips] = await Promise.all([
        searchCommonsAudio(musicQuery, 'MUSIC & HERITAGE', 6),
        searchCommonsAudio(generalQuery, 'CULTURAL AUDIO', 6),
      ]);

      const merged = [];
      const seen = new Set();
      for (const clip of [...musicClips, ...generalClips]) {
        if (!seen.has(clip.id)) {
          seen.add(clip.id);
          merged.push(clip);
        }
      }

      return merged.slice(0, 8);
    },
    { forceRefresh }
  );
}

/**
 * 4. RADIO BROWSER API — Live Streaming Local Radio Stations by ISO2 Code
 */
export function fetchLiveRadioStations(iso2, { forceRefresh = false } = {}) {
  if (!iso2) return Promise.resolve([]);
  return cachedFetch(
    `radio_live:${iso2.toUpperCase()}`,
    async () => {
      const servers = [
        'https://de1.api.radio-browser.info',
        'https://at1.api.radio-browser.info',
      ];

      for (const base of servers) {
        try {
          const url = `${base}/json/stations/bycountrycodeexact/${encodeURIComponent(
            iso2.toUpperCase()
          )}?limit=12&order=clickcount&reverse=true&hidebroken=true`;
          const res = await fetch(url);
          if (!res.ok) continue;
          const stations = await res.json();
          if (!Array.isArray(stations)) continue;

          const cleanStations = stations
            .filter((s) => s.url_resolved && s.url_resolved.startsWith('https://') && s.name?.trim())
            .map((s) => ({
              id: s.stationuuid,
              name: s.name.trim(),
              streamUrl: s.url_resolved,
              tags: s.tags
                ? s.tags
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .slice(0, 4)
                : [],
              language: s.language || '',
              bitrate: s.bitrate || 0,
              codec: s.codec || 'MP3',
              homepage: s.homepage || null,
            }));

          const seen = new Set();
          return cleanStations
            .filter((st) => {
              const key = st.name.toLowerCase();
              if (seen.has(key)) return false;
              seen.add(key);
              return true;
            })
            .slice(0, 6);
        } catch {
          // Try mirror server
        }
      }

      return [];
    },
    { forceRefresh, ttlMs: 30 * 60 * 1000 } // 30-min cache for live radio lists
  );
}

/**
 * 5. WIKIMEDIA COMMONS CULTURAL PHOTO GALLERY
 */
export function fetchCommonsPhotos(countryMeta, { forceRefresh = false } = {}) {
  return cachedFetch(
    `commons_photos:${countryMeta.qid}`,
    async () => {
      const query = `"${countryMeta.name}" culture OR traditional OR architecture OR market OR festival OR landscape filetype:bitmap`;
      const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
        query
      )}&gsrlimit=10&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=640&format=json&origin=*`;

      const res = await fetch(url, { headers: WIKIMEDIA_HEADERS });
      if (!res.ok) return [];
      const json = await res.json();
      const pages = Object.values(json?.query?.pages || {});

      return pages
        .map((page) => {
          const info = page.imageinfo?.[0];
          if (!info || !info.thumburl) return null;
          if (!/^image\/(jpeg|png|webp)$/i.test(info.mime || '')) return null;
          if ((info.width || 0) < 400 || (info.height || 0) < 280) return null;
          if (/(map|flag|locator|coat of arms|emblem|chart|logo)/i.test(page.title)) return null;

          const meta = info.extmetadata || {};
          return {
            id: page.pageid,
            title: prettifyCommonsTitle(page.title),
            thumbUrl: info.thumburl,
            fullUrl: info.url,
            description: cleanHtmlText(meta.ImageDescription?.value),
            artist: cleanHtmlText(meta.Artist?.value),
            license: cleanHtmlText(meta.LicenseShortName?.value) || 'Wikimedia Commons',
            commonsUrl:
              info.descriptionurl ||
              `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
          };
        })
        .filter(Boolean)
        .slice(0, 8);
    },
    { forceRefresh }
  );
}

/**
 * 6. OPEN LIBRARY API — Cultural Books, History & Literature
 */
export function fetchCulturalBooks(countryMeta, { forceRefresh = false } = {}) {
  return cachedFetch(
    `openlibrary_books:${countryMeta.qid}`,
    async () => {
      const query = `${countryMeta.name} culture history`;
      const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(
        query
      )}&limit=8&fields=key,title,author_name,first_publish_year,cover_i`;

      const res = await fetch(url);
      if (!res.ok) return [];
      const json = await res.json();
      const docs = json?.docs || [];

      return docs
        .filter((d) => d.title && d.key)
        .map((d) => ({
          id: d.key,
          title: d.title,
          authors: Array.isArray(d.author_name) ? d.author_name.slice(0, 2).join(', ') : 'Various authors',
          year: d.first_publish_year || null,
          coverUrl: d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : null,
          url: `https://openlibrary.org${d.key}`,
        }))
        .slice(0, 6);
    },
    { forceRefresh }
  );
}

/**
 * 7. WORLD BANK API — Official Country Classification & Coordinates
 */
export function fetchWorldBankProfile(iso2, { forceRefresh = false } = {}) {
  if (!iso2) return Promise.resolve(null);
  return cachedFetch(
    `worldbank:${iso2.toUpperCase()}`,
    async () => {
      const url = `https://api.worldbank.org/v2/country/${encodeURIComponent(iso2)}?format=json`;
      const res = await fetch(url);
      if (!res.ok) return null;
      const json = await res.json();
      const entry = Array.isArray(json) && Array.isArray(json[1]) ? json[1][0] : null;
      if (!entry) return null;

      return {
        region: entry.region?.value || null,
        incomeLevel: entry.incomeLevel?.value || null,
        capitalCity: entry.capitalCity || null,
        latitude: entry.latitude ? Number(entry.latitude) : null,
        longitude: entry.longitude ? Number(entry.longitude) : null,
      };
    },
    { forceRefresh }
  );
}

/**
 * Backwards-compatible aggregated media fetcher.
 */
export async function fetchAllCountryMedia(countryMeta, { lang = 'en', forceRefresh = false } = {}) {
  const [texts, videos, audios, radioStations, photos, books, worldBank] = await Promise.all([
    fetchWikipediaCulturalTexts(countryMeta, lang, { forceRefresh }).catch(() => ({
      lang,
      chapters: [],
    })),
    fetchCommonsVideos(countryMeta, { forceRefresh }).catch(() => []),
    fetchCommonsAudios(countryMeta, { forceRefresh }).catch(() => []),
    fetchLiveRadioStations(countryMeta.iso2, { forceRefresh }).catch(() => []),
    fetchCommonsPhotos(countryMeta, { forceRefresh }).catch(() => []),
    fetchCulturalBooks(countryMeta, { forceRefresh }).catch(() => []),
    fetchWorldBankProfile(countryMeta.iso2, { forceRefresh }).catch(() => null),
  ]);

  return { texts, videos, audios, radioStations, photos, books, worldBank };
}
