/**
 * Optimized Wikidata SPARQL Query Service Client for CultureCoach (Safari OS).
 * Split into independent, fast queries with 2-tier persistent caching and
 * in-flight deduplication so the Country Dashboard streams in progressively
 * instead of blocking on the slowest query.
 */

import { cachedFetch } from './cache.js';

export const WIKIDATA_SPARQL_ENDPOINT = 'https://query.wikidata.org/sparql';
export const CULTURE_COACH_USER_AGENT = 'CultureCoach/2.0 (contact@culturecoach.app)';

export function buildCommonsFileUrl(rawValue, width = null) {
  if (!rawValue || typeof rawValue !== 'string') return null;

  try {
    const marker = 'Special:FilePath/';
    const idx = rawValue.indexOf(marker);
    let rawFilename = idx !== -1 ? rawValue.slice(idx + marker.length) : rawValue.split('/').pop();
    rawFilename = rawFilename.split('?')[0];
    const decodedFilename = decodeURIComponent(rawFilename);
    const base = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(decodedFilename)}`;
    return width ? `${base}?width=${width}` : base;
  } catch {
    return rawValue.replace(/^http:\/\//i, 'https://');
  }
}

export function buildCommonsImageUrl(rawValue, width = 400) {
  return buildCommonsFileUrl(rawValue, width);
}

export function extractQid(uri) {
  if (!uri) return null;
  const match = uri.match(/(Q\d+)$/);
  return match ? match[1] : null;
}

export function formatWikidataDate(isoString) {
  if (!isoString) return null;

  if (isoString.startsWith('-')) {
    const yearMatch = isoString.match(/^-(\d+)/);
    if (yearMatch) {
      const bceYear = parseInt(yearMatch[1], 10);
      return bceYear > 0 ? `${bceYear} BCE` : null;
    }
  }

  const match = isoString.match(/^(\d{1,4})-(\d{2})-(\d{2})/);
  if (!match) return isoString;

  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);

  if (month === 1 && day === 1) return `${year}`;
  if (year < 1000) return `${year} CE`;

  try {
    const date = new Date(Date.UTC(year, month - 1, day));
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(date);
  } catch {
    return `${year}`;
  }
}

function uniqueCleanStrings(values) {
  const seen = new Set();
  const result = [];
  for (const val of values) {
    if (!val) continue;
    const trimmed = val.trim();
    if (!trimmed || /^Q\d+$/.test(trimmed)) continue;
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      result.push(trimmed);
    }
  }
  return result;
}

function isPlayableAudioUrl(url) {
  if (!url) return false;
  const clean = url.split('?')[0].toLowerCase();
  return /\.(ogg|oga|opus|mp3|wav|flac|m4a|webm)$/.test(clean);
}

export async function runSparqlQuery(sparql, signal) {
  const encodedQuery = encodeURIComponent(sparql.trim());
  const url = `${WIKIDATA_SPARQL_ENDPOINT}?query=${encodedQuery}&format=json`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/sparql-results+json',
      'User-Agent': CULTURE_COACH_USER_AGENT,
      'Api-User-Agent': CULTURE_COACH_USER_AGENT,
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Wikidata SPARQL request failed (HTTP ${response.status})`);
  }

  const json = await response.json();
  return json?.results?.bindings || [];
}

/**
 * FAST QUERY 1 (~250ms): Core Facts & National Symbols (direct triples on wd:QID).
 */
export function buildCoreCountryQuery(qid) {
  return `SELECT
  (SAMPLE(?cLabel) AS ?countryLabel)
  (SAMPLE(?desc) AS ?description)
  (SAMPLE(?offEn) AS ?officialNameEn)
  (SAMPLE(?offAny) AS ?officialNameAny)
  (GROUP_CONCAT(DISTINCT ?capLabel; SEPARATOR="|") AS ?capitals)
  (GROUP_CONCAT(DISTINCT ?curLabel; SEPARATOR="|") AS ?currencies)
  (GROUP_CONCAT(DISTINCT ?langLabel; SEPARATOR="|") AS ?officialLanguages)
  (MAX(?pop) AS ?population)
  (MAX(?ar) AS ?area)
  (SAMPLE(?mEn) AS ?mottoEn)
  (SAMPLE(?mAny) AS ?mottoAny)
  (SAMPLE(?dem) AS ?demonym)
  (SAMPLE(?hpLabel) AS ?highestPointLabel)
  (SAMPLE(?antLabel) AS ?anthemLabel)
  (GROUP_CONCAT(DISTINCT STR(?antAud); SEPARATOR="|") AS ?anthemAudios)
  (GROUP_CONCAT(DISTINCT STR(?pronAud); SEPARATOR="|") AS ?pronunciationAudios)
  (SAMPLE(?flLabel) AS ?flagEntityLabel)
  (SAMPLE(?flImg) AS ?flagImage)
  (SAMPLE(?coaImg) AS ?coatOfArmsImage)
  (SAMPLE(?coaLabel) AS ?coatOfArmsEntityLabel)
  (MIN(?inc) AS ?inception)
  (SAMPLE(?enWiki) AS ?wikipediaUrl)
  (SAMPLE(?frWiki) AS ?frWikipediaUrl)
  (SAMPLE(?commons) AS ?commonsGallery)
WHERE {
  VALUES ?country { wd:${qid} }
  OPTIONAL { ?country rdfs:label ?cLabel . FILTER(LANG(?cLabel) = "en") }
  OPTIONAL { ?country schema:description ?desc . FILTER(LANG(?desc) = "en") }
  OPTIONAL { ?country wdt:P1448 ?offEn . FILTER(LANG(?offEn) = "en") }
  OPTIONAL { ?country wdt:P1448 ?offAny . }
  OPTIONAL { ?country wdt:P36 ?cap . ?cap rdfs:label ?capLabel . FILTER(LANG(?capLabel) = "en") }
  OPTIONAL { ?country wdt:P38 ?cur . ?cur rdfs:label ?curLabel . FILTER(LANG(?curLabel) = "en") }
  OPTIONAL { ?country wdt:P37 ?lang . ?lang rdfs:label ?langLabel . FILTER(LANG(?langLabel) = "en") }
  OPTIONAL { ?country wdt:P1082 ?pop . }
  OPTIONAL { ?country wdt:P2046 ?ar . }
  OPTIONAL { ?country wdt:P1451 ?mEn . FILTER(LANG(?mEn) = "en") }
  OPTIONAL { ?country wdt:P1451 ?mAny . }
  OPTIONAL { ?country wdt:P1549 ?dem . FILTER(LANG(?dem) = "en") }
  OPTIONAL { ?country wdt:P610 ?hp . ?hp rdfs:label ?hpLabel . FILTER(LANG(?hpLabel) = "en") }
  OPTIONAL {
    ?country wdt:P85 ?ant .
    OPTIONAL { ?ant rdfs:label ?antLabel . FILTER(LANG(?antLabel) = "en") }
    OPTIONAL { ?ant wdt:P51 ?antAud . }
  }
  OPTIONAL { ?country wdt:P443 ?pronAud . }
  OPTIONAL { ?country wdt:P163 ?fl . ?fl rdfs:label ?flLabel . FILTER(LANG(?flLabel) = "en") }
  OPTIONAL { ?country wdt:P41 ?flImg . }
  OPTIONAL { ?country wdt:P94 ?coaImg . }
  OPTIONAL { ?country wdt:P237 ?coa . ?coa rdfs:label ?coaLabel . FILTER(LANG(?coaLabel) = "en") }
  OPTIONAL { ?country wdt:P571 ?inc . }
  OPTIONAL { ?country wdt:P935 ?commons . }
  OPTIONAL { ?enWiki schema:about ?country ; schema:isPartOf <https://en.wikipedia.org/> . }
  OPTIONAL { ?frWiki schema:about ?country ; schema:isPartOf <https://fr.wikipedia.org/> . }
}`;
}

/**
 * FAST QUERY 2 (~250ms): Languages, Direct Religions, Ethnic Groups, and Neighbors.
 * Only touches direct outgoing predicates from wd:QID for instant response.
 */
function buildFastCultureLinksQuery(qid) {
  return `SELECT DISTINCT ?kind ?item ?itemLabel ?isOfficial WHERE {
  {
    SELECT DISTINCT ?kind ?item ?isOfficial WHERE {
      VALUES ?country { wd:${qid} }
      { ?country wdt:P37 ?item . BIND("language" AS ?kind) BIND(true AS ?isOfficial) }
      UNION
      { ?country wdt:P2936 ?item . BIND("language" AS ?kind) BIND(false AS ?isOfficial) }
      UNION
      { ?country wdt:P3075 ?item . BIND("religion" AS ?kind) BIND(true AS ?isOfficial) }
      UNION
      { ?country wdt:P140 ?item . BIND("religion" AS ?kind) BIND(false AS ?isOfficial) }
      UNION
      { ?country wdt:P172 ?item . BIND("ethnicGroup" AS ?kind) BIND(false AS ?isOfficial) }
      UNION
      {
        ?country wdt:P47 ?item .
        MINUS { ?item wdt:P576 [] . }
        BIND("neighbor" AS ?kind)
        BIND(false AS ?isOfficial)
      }
    }
  }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}`;
}

/**
 * QUERY 3 (Streamed asynchronously): UNESCO World Heritage Sites (up to 6).
 */
function buildHeritageQuery(qid) {
  return `SELECT ?site ?siteLabel ?siteDescription ?image ?unescoId WHERE {
  {
    SELECT ?site (SAMPLE(?img) AS ?image) (SAMPLE(?uid) AS ?unescoId) WHERE {
      VALUES ?country { wd:${qid} }
      { ?site wdt:P17 ?country ; wdt:P1435 wd:Q9259 . }
      UNION
      { ?site wdt:P17 ?country ; wdt:P31 wd:Q9259 . }
      OPTIONAL { ?site wdt:P757 ?uid . }
      OPTIONAL { ?site wdt:P18 ?img . }
    }
    GROUP BY ?site
    ORDER BY DESC(BOUND(?unescoId)) DESC(BOUND(?image))
    LIMIT 6
  }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}`;
}

/**
 * QUERY 4 (Streamed asynchronously): Area Religions & Traditional Dishes (bounded subqueries).
 */
function buildDepthReligionsDishesQuery(qid) {
  return `SELECT DISTINCT ?kind ?item ?itemLabel WHERE {
  {
    SELECT DISTINCT ?kind ?item WHERE {
      VALUES ?country { wd:${qid} }
      {
        ?relOfArea wdt:P279 wd:Q66374263 ;
                   wdt:P8225 ?item .
        ?areaRel wdt:P31 ?relOfArea ;
                 wdt:P17 ?country .
        BIND("religion" AS ?kind)
      }
      UNION
      {
        SELECT ("dish" AS ?kind) ?item WHERE {
          ?item wdt:P495 wd:${qid} ;
                wdt:P31 wd:Q746549 .
        }
        LIMIT 12
      }
    }
  }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}`;
}

/**
 * Fetches Core Facts & National Symbols (~250ms, cached + deduplicated).
 */
export function fetchCoreCountryProfile(qid, { forceRefresh = false } = {}) {
  return cachedFetch(
    `wd_core_v2:${qid}`,
    async () => {
      const coreSparql = buildCoreCountryQuery(qid);
      const coreRows = await runSparqlQuery(coreSparql);
      const row = coreRows[0] || {};

      const splitPipe = (val) =>
        val ? uniqueCleanStrings(val.split('|')) : [];

      const capitals = splitPipe(row.capitals?.value);
      const currencies = splitPipe(row.currencies?.value);
      const officialLanguages = splitPipe(row.officialLanguages?.value);

      const rawPop = Number(row.population?.value);
      const population = !Number.isNaN(rawPop) && rawPop > 0 ? rawPop : null;

      const rawArea = Number(row.area?.value);
      const areaKm2 = !Number.isNaN(rawArea) && rawArea > 0 ? rawArea : null;

      const anthemAudioList = row.anthemAudios?.value ? row.anthemAudios.value.split('|') : [];
      const pronAudioList = row.pronunciationAudios?.value
        ? row.pronunciationAudios.value.split('|')
        : [];
      const rawAnthemAudio = anthemAudioList.find((v) => isPlayableAudioUrl(v));
      const rawPronunciationAudio = pronAudioList.find((v) => isPlayableAudioUrl(v));

      return {
        facts: {
          countryLabel: row.countryLabel?.value || null,
          description: row.description?.value || null,
          officialName: row.officialNameEn?.value || row.officialNameAny?.value || null,
          capital: capitals.join(', ') || null,
          currencies,
          officialLanguages,
          population,
          areaKm2,
          motto: row.mottoEn?.value || row.mottoAny?.value || null,
          demonym: row.demonym?.value || null,
          highestPoint: row.highestPointLabel?.value || null,
        },
        symbols: {
          anthem: row.anthemLabel?.value || null,
          anthemAudioUrl: rawAnthemAudio ? buildCommonsFileUrl(rawAnthemAudio) : null,
          pronunciationAudioUrl: rawPronunciationAudio
            ? buildCommonsFileUrl(rawPronunciationAudio)
            : null,
          flagLabel: row.flagEntityLabel?.value || null,
          flagImageUrl: buildCommonsImageUrl(row.flagImage?.value, 400),
          coatOfArmsLabel: row.coatOfArmsEntityLabel?.value || null,
          coatOfArmsUrl: buildCommonsImageUrl(row.coatOfArmsImage?.value, 320),
          inception: formatWikidataDate(row.inception?.value),
          wikipediaUrl: row.wikipediaUrl?.value || null,
          frWikipediaUrl: row.frWikipediaUrl?.value || null,
          commonsGallery: row.commonsGallery?.value || null,
        },
        sampleSparql: coreSparql,
      };
    },
    { forceRefresh }
  );
}

/**
 * Fetches Languages, Direct Religions, Ethnic Groups & Neighbors (~250ms, cached + deduplicated).
 */
export function fetchFastCultureLinks(qid, { forceRefresh = false } = {}) {
  return cachedFetch(
    `wd_links:${qid}`,
    async () => {
      const rows = await runSparqlQuery(buildFastCultureLinksQuery(qid));
      const languageMap = new Map();
      const religionMap = new Map();
      const ethnicGroupMap = new Map();
      const neighborMap = new Map();

      for (const row of rows) {
        const kind = row.kind?.value;
        const uri = row.item?.value;
        const itemQid = extractQid(uri);
        const label = row.itemLabel?.value;
        const isOfficial = row.isOfficial?.value === 'true';

        if (!label || /^Q\d+$/.test(label)) continue;

        if (kind === 'language') {
          const key = label.toLowerCase();
          const existing = languageMap.get(key);
          languageMap.set(key, {
            qid: itemQid || key,
            label,
            isOfficial: Boolean(existing?.isOfficial || isOfficial),
          });
        } else if (kind === 'religion') {
          const key = itemQid || label.toLowerCase();
          const existing = religionMap.get(key);
          religionMap.set(key, {
            qid: itemQid || key,
            label,
            isOfficial: Boolean(existing?.isOfficial || isOfficial),
          });
        } else if (kind === 'ethnicGroup') {
          const key = itemQid || label.toLowerCase();
          if (!ethnicGroupMap.has(key)) ethnicGroupMap.set(key, { qid: itemQid || key, label });
        } else if (kind === 'neighbor' && itemQid && itemQid !== qid) {
          if (!neighborMap.has(itemQid)) neighborMap.set(itemQid, { qid: itemQid, label });
        }
      }

      return {
        languages: Array.from(languageMap.values()).sort((a, b) => {
          if (a.isOfficial !== b.isOfficial) return a.isOfficial ? -1 : 1;
          return a.label.localeCompare(b.label);
        }),
        religions: Array.from(religionMap.values()).sort((a, b) => {
          if (a.isOfficial !== b.isOfficial) return a.isOfficial ? -1 : 1;
          return a.label.localeCompare(b.label);
        }),
        ethnicGroups: Array.from(ethnicGroupMap.values())
          .sort((a, b) => a.label.localeCompare(b.label))
          .slice(0, 18),
        neighbors: Array.from(neighborMap.values()).sort((a, b) => a.label.localeCompare(b.label)),
      };
    },
    { forceRefresh }
  );
}

/**
 * Fetches UNESCO World Heritage Sites (streamed independently, cached + deduplicated).
 */
export function fetchHeritageSites(qid, { forceRefresh = false } = {}) {
  return cachedFetch(
    `wd_heritage:${qid}`,
    async () => {
      const rows = await runSparqlQuery(buildHeritageQuery(qid));
      const seenSites = new Set();
      const sites = [];

      for (const row of rows) {
        const siteUri = row.site?.value;
        const siteQid = extractQid(siteUri);
        const label = row.siteLabel?.value;
        if (!label || /^Q\d+$/.test(label) || seenSites.has(siteQid || label)) continue;
        seenSites.add(siteQid || label);

        sites.push({
          qid: siteQid,
          label,
          description: row.siteDescription?.value || null,
          unescoId: row.unescoId?.value || null,
          imageUrl: buildCommonsImageUrl(row.image?.value, 400),
          wikidataUrl: siteUri ? siteUri.replace(/^http:\/\//i, 'https://') : null,
        });
      }

      return sites;
    },
    { forceRefresh }
  );
}

/**
 * Fetches Practiced Religions & Traditional Dishes (streamed independently, cached + deduplicated).
 */
export function fetchDepthReligionsAndDishes(qid, { forceRefresh = false } = {}) {
  return cachedFetch(
    `wd_depth:${qid}`,
    async () => {
      const rows = await runSparqlQuery(buildDepthReligionsDishesQuery(qid));
      const religions = [];
      const dishes = [];
      const seenRel = new Set();
      const seenDish = new Set();

      for (const row of rows) {
        const kind = row.kind?.value;
        const uri = row.item?.value;
        const itemQid = extractQid(uri);
        const label = row.itemLabel?.value;
        if (!label || /^Q\d+$/.test(label)) continue;

        if (kind === 'religion') {
          const key = itemQid || label.toLowerCase();
          if (!seenRel.has(key)) {
            seenRel.add(key);
            religions.push({ qid: itemQid || key, label, isOfficial: false });
          }
        } else if (kind === 'dish') {
          const key = itemQid || label.toLowerCase();
          if (!seenDish.has(key)) {
            seenDish.add(key);
            dishes.push({
              qid: itemQid || key,
              label,
              wikidataUrl: uri ? uri.replace(/^http:\/\//i, 'https://') : null,
            });
          }
        }
      }

      return {
        religions: religions.sort((a, b) => a.label.localeCompare(b.label)),
        dishes: dishes.sort((a, b) => a.label.localeCompare(b.label)),
      };
    },
    { forceRefresh }
  );
}

/**
 * Aggregated helper (kept for convenience / testing).
 */
export async function fetchCountryDashboardData(qid, { forceRefresh = false } = {}) {
  const [core, links, heritage, depth] = await Promise.all([
    fetchCoreCountryProfile(qid, { forceRefresh }),
    fetchFastCultureLinks(qid, { forceRefresh }).catch(() => ({
      languages: [],
      religions: [],
      ethnicGroups: [],
      neighbors: [],
    })),
    fetchHeritageSites(qid, { forceRefresh }).catch(() => []),
    fetchDepthReligionsAndDishes(qid, { forceRefresh }).catch(() => ({
      religions: [],
      dishes: [],
    })),
  ]);

  const mergedReligionsMap = new Map();
  for (const r of [...links.religions, ...depth.religions]) {
    const existing = mergedReligionsMap.get(r.qid);
    mergedReligionsMap.set(r.qid, {
      ...r,
      isOfficial: Boolean(existing?.isOfficial || r.isOfficial),
    });
  }

  return {
    ...core,
    languages: links.languages,
    religions: Array.from(mergedReligionsMap.values()).sort((a, b) => {
      if (a.isOfficial !== b.isOfficial) return a.isOfficial ? -1 : 1;
      return a.label.localeCompare(b.label);
    }),
    ethnicGroups: links.ethnicGroups,
    dishes: depth.dishes,
    neighbors: links.neighbors,
    heritage,
  };
}
