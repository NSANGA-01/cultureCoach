import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import { COUNTRY_QIDS, COUNTRY_META } from '../data/countries';
import { getCached } from '../services/cache';
import {
  fetchCoreCountryProfile,
  fetchFastCultureLinks,
  fetchHeritageSites,
  fetchDepthReligionsAndDishes,
} from '../services/sparql';
import {
  fetchWikipediaCulturalTexts,
  fetchCommonsVideos,
  fetchCommonsAudios,
  fetchLiveRadioStations,
  fetchCommonsPhotos,
  fetchCulturalBooks,
  fetchWorldBankProfile,
} from '../services/mediaApis';

const CultureContext = createContext(null);

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('safari-os-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function mergeReligions(directReligions = [], depthReligions = []) {
  const map = new Map();
  for (const r of [...directReligions, ...depthReligions]) {
    const existing = map.get(r.qid);
    map.set(r.qid, {
      ...r,
      isOfficial: Boolean(existing?.isOfficial || r.isOfficial),
    });
  }
  return Array.from(map.values()).sort((a, b) => {
    if (a.isOfficial !== b.isOfficial) return a.isOfficial ? -1 : 1;
    return a.label.localeCompare(b.label);
  });
}

/**
 * Synchronously hydrates any already-cached slices for 0ms instant navigation!
 */
function readCachedCountrySnapshot(meta, lang) {
  if (!meta) return null;
  const qid = meta.qid;
  const iso2 = (meta.iso2 || '').toUpperCase();

  const core = getCached(`wd_core_v2:${qid}`);
  const links = getCached(`wd_links:${qid}`);
  const heritage = getCached(`wd_heritage:${qid}`);
  const depth = getCached(`wd_depth:${qid}`);
  const texts = getCached(`wiki_texts:${qid}:${lang}`);
  const videos = getCached(`commons_videos:${qid}`);
  const audios = getCached(`commons_audios:${qid}`);
  const radioStations = iso2 ? getCached(`radio_live:${iso2}`) : null;
  const photos = getCached(`commons_photos:${qid}`);
  const books = getCached(`openlibrary_books:${qid}`);
  const worldBank = iso2 ? getCached(`worldbank:${iso2}`) : null;

  return {
    core,
    links,
    heritage,
    depth,
    texts,
    videos,
    audios,
    radioStations,
    photos,
    books,
    worldBank,
  };
}

export function CultureProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [recentCountries, setRecentCountries] = useState([]);
  const [textLang, setTextLang] = useState('en');
  const [reloadNonce, setReloadNonce] = useState(0);
  const [forceRefreshFlag, setForceRefreshFlag] = useState(false);

  // Granular streamed data slices
  const [coreData, setCoreData] = useState(null);
  const [linksData, setLinksData] = useState(null);
  const [heritageData, setHeritageData] = useState(null);
  const [depthData, setDepthData] = useState(null);
  const [textsData, setTextsData] = useState(null);
  const [videosData, setVideosData] = useState(null);
  const [audiosData, setAudiosData] = useState(null);
  const [radioData, setRadioData] = useState(null);
  const [photosData, setPhotosData] = useState(null);
  const [booksData, setBooksData] = useState(null);
  const [worldBankData, setWorldBankData] = useState(null);

  const [sectionLoading, setSectionLoading] = useState({
    core: false,
    links: false,
    heritage: false,
    texts: false,
    audio: false,
    radio: false,
    videos: false,
    photos: false,
    books: false,
  });

  const [coreError, setCoreError] = useState(null);
  const [heritageError, setHeritageError] = useState(null);

  const hoverTimerRef = useRef(null);
  const preloadedSetRef = useRef(new Set());

  const selectedQid = selectedCountry ? COUNTRY_QIDS[selectedCountry] : null;
  const selectedMeta = selectedCountry ? COUNTRY_META[selectedCountry] : null;

  // Apply Safari OS dark/light theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
      if (themeMeta) themeMeta.setAttribute('content', '#f2ede0');
    } else {
      root.removeAttribute('data-theme');
      if (themeMeta) themeMeta.setAttribute('content', '#090909');
    }
    try {
      localStorage.setItem('safari-os-theme', theme);
    } catch {
      // Ignore private browsing storage restrictions
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  /**
   * Silently preloads Tier-1 data (Facts, Languages/Neighbors, Wikipedia Texts, Live Radio)
   * on hover/focus intent with gentle debouncing so clicking opens almost instantaneously.
   */
  const preloadCountry = useCallback(
    (countryName, immediate = false) => {
      const meta = COUNTRY_META[countryName];
      if (!meta) return;

      const cacheKey = `${meta.qid}:${textLang}`;
      if (preloadedSetRef.current.has(cacheKey)) return;

      const runPreload = () => {
        preloadedSetRef.current.add(cacheKey);
        fetchCoreCountryProfile(meta.qid).catch(() => {});
        fetchFastCultureLinks(meta.qid).catch(() => {});
        fetchWikipediaCulturalTexts(meta, textLang).catch(() => {});
        if (meta.iso2) {
          fetchLiveRadioStations(meta.iso2).catch(() => {});
          fetchWorldBankProfile(meta.iso2).catch(() => {});
        }
      };

      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (immediate) {
        runPreload();
      } else {
        hoverTimerRef.current = setTimeout(runPreload, 140);
      }
    },
    [textLang]
  );

  const cancelPreload = useCallback(() => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  // Gentle staggered idle pre-warming for top African spotlight nations (respecting rate limits)
  useEffect(() => {
    if (selectedCountry) return;
    const spotlights = ['Rwanda', 'Senegal', 'Kenya'];
    const timers = spotlights.map((name, idx) =>
      setTimeout(() => {
        const meta = COUNTRY_META[name];
        if (!meta) return;
        const already = getCached(`wd_core_v2:${meta.qid}`);
        if (!already) {
          fetchCoreCountryProfile(meta.qid).catch(() => {});
          fetchWikipediaCulturalTexts(meta, 'en').catch(() => {});
        }
      }, 1500 + idx * 1400)
    );
    return () => timers.forEach(clearTimeout);
  }, [selectedCountry]);

  const selectCountry = useCallback((countryName) => {
    if (!countryName || !COUNTRY_QIDS[countryName]) return;
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setForceRefreshFlag(false);
    setSelectedCountry(countryName);
    setRecentCountries((prev) => {
      const next = [countryName, ...prev.filter((c) => c !== countryName)];
      return next.slice(0, 5);
    });
  }, []);

  const openExplorer = useCallback(() => {
    setSelectedCountry(null);
    setCoreError(null);
  }, []);

  const refreshDashboard = useCallback(() => {
    setForceRefreshFlag(true);
    setReloadNonce((n) => n + 1);
  }, []);

  // Progressive streaming pipeline for the active country
  useEffect(() => {
    if (!selectedQid || !selectedMeta) {
      setCoreData(null);
      setLinksData(null);
      setHeritageData(null);
      setDepthData(null);
      setTextsData(null);
      setVideosData(null);
      setAudiosData(null);
      setRadioData(null);
      setPhotosData(null);
      setBooksData(null);
      setWorldBankData(null);
      setCoreError(null);
      setHeritageError(null);
      return;
    }

    let isActive = true;
    const force = forceRefreshFlag;

    // 1. Hydrate immediately from cache (0ms!) if not force-refreshing
    const snap = force ? {} : readCachedCountrySnapshot(selectedMeta, textLang) || {};

    setCoreData(snap.core || null);
    setLinksData(snap.links || null);
    setHeritageData(snap.heritage || null);
    setDepthData(snap.depth || null);
    setTextsData(snap.texts || null);
    setVideosData(snap.videos || null);
    setAudiosData(snap.audios || null);
    setRadioData(snap.radioStations || null);
    setPhotosData(snap.photos || null);
    setBooksData(snap.books || null);
    setWorldBankData(snap.worldBank || null);
    setCoreError(null);
    setHeritageError(null);

    setSectionLoading({
      core: !snap.core,
      links: !snap.links,
      heritage: !snap.heritage,
      texts: !snap.texts,
      audio: !snap.audios,
      radio: !snap.radioStations,
      videos: !snap.videos,
      photos: !snap.photos,
      books: !snap.books,
    });

    // 2. Stream Tier-1 fast queries immediately (~250–400ms each)
    fetchCoreCountryProfile(selectedQid, { forceRefresh: force })
      .then((res) => {
        if (!isActive) return;
        setCoreData(res);
        setSectionLoading((s) => ({ ...s, core: false }));
      })
      .catch((err) => {
        if (!isActive) return;
        setCoreError(err?.message || 'Unable to reach Wikidata Query Service.');
        setSectionLoading((s) => ({ ...s, core: false }));
      });

    fetchFastCultureLinks(selectedQid, { forceRefresh: force })
      .then((res) => {
        if (!isActive) return;
        setLinksData(res);
        setSectionLoading((s) => ({ ...s, links: false }));
      })
      .catch(() => {
        if (!isActive) return;
        setSectionLoading((s) => ({ ...s, links: false }));
      });

    fetchWikipediaCulturalTexts(selectedMeta, textLang, { forceRefresh: force })
      .then((res) => {
        if (!isActive) return;
        setTextsData(res);
        setSectionLoading((s) => ({ ...s, texts: false }));
      })
      .catch(() => {
        if (!isActive) return;
        setSectionLoading((s) => ({ ...s, texts: false }));
      });

    fetchWorldBankProfile(selectedMeta.iso2, { forceRefresh: force })
      .then((res) => {
        if (isActive) setWorldBankData(res);
      })
      .catch(() => {});

    fetchLiveRadioStations(selectedMeta.iso2, { forceRefresh: force })
      .then((res) => {
        if (!isActive) return;
        setRadioData(res);
        setSectionLoading((s) => ({ ...s, radio: false }));
      })
      .catch(() => {
        if (!isActive) return;
        setSectionLoading((s) => ({ ...s, radio: false }));
      });

    // 3. Stream Tier-2 richer queries in parallel (never blocking Tier-1 paint!)
    fetchHeritageSites(selectedQid, { forceRefresh: force })
      .then((res) => {
        if (!isActive) return;
        setHeritageData(res);
        setSectionLoading((s) => ({ ...s, heritage: false }));
      })
      .catch((err) => {
        if (!isActive) return;
        setHeritageError(err?.message || 'Query timed out');
        setSectionLoading((s) => ({ ...s, heritage: false }));
      });

    fetchDepthReligionsAndDishes(selectedQid, { forceRefresh: force })
      .then((res) => {
        if (isActive) setDepthData(res);
      })
      .catch(() => {});

    fetchCommonsAudios(selectedMeta, { forceRefresh: force })
      .then((res) => {
        if (!isActive) return;
        setAudiosData(res);
        setSectionLoading((s) => ({ ...s, audio: false }));
      })
      .catch(() => {
        if (!isActive) return;
        setSectionLoading((s) => ({ ...s, audio: false }));
      });

    fetchCommonsVideos(selectedMeta, { forceRefresh: force })
      .then((res) => {
        if (!isActive) return;
        setVideosData(res);
        setSectionLoading((s) => ({ ...s, videos: false }));
      })
      .catch(() => {
        if (!isActive) return;
        setSectionLoading((s) => ({ ...s, videos: false }));
      });

    fetchCommonsPhotos(selectedMeta, { forceRefresh: force })
      .then((res) => {
        if (!isActive) return;
        setPhotosData(res);
        setSectionLoading((s) => ({ ...s, photos: false }));
      })
      .catch(() => {
        if (!isActive) return;
        setSectionLoading((s) => ({ ...s, photos: false }));
      });

    fetchCulturalBooks(selectedMeta, { forceRefresh: force })
      .then((res) => {
        if (!isActive) return;
        setBooksData(res);
        setSectionLoading((s) => ({ ...s, books: false }));
      })
      .catch(() => {
        if (!isActive) return;
        setSectionLoading((s) => ({ ...s, books: false }));
      });

    return () => {
      isActive = false;
    };
  }, [selectedQid, reloadNonce, forceRefreshFlag]);

  // Fast language switch (EN <-> FR) for Wikipedia cultural essays only
  const changeTextLang = useCallback(
    (nextLang) => {
      if (nextLang === textLang) return;
      setTextLang(nextLang);

      if (!selectedMeta) return;
      const cachedTexts = getCached(`wiki_texts:${selectedMeta.qid}:${nextLang}`);
      if (cachedTexts) {
        setTextsData(cachedTexts);
        return;
      }

      setSectionLoading((s) => ({ ...s, texts: true }));
      fetchWikipediaCulturalTexts(selectedMeta, nextLang)
        .then((res) => {
          setTextsData(res);
          setSectionLoading((s) => ({ ...s, texts: false }));
        })
        .catch(() => {
          setSectionLoading((s) => ({ ...s, texts: false }));
        });
    },
    [textLang, selectedMeta]
  );

  // Assemble combined view model cleanly
  const dashboardData = {
    facts: coreData?.facts || {},
    symbols: coreData?.symbols || {},
    sampleSparql: coreData?.sampleSparql || '',
    languages: linksData?.languages || [],
    religions: mergeReligions(linksData?.religions, depthData?.religions),
    ethnicGroups: linksData?.ethnicGroups || [],
    dishes: depthData?.dishes || [],
    neighbors: linksData?.neighbors || [],
    heritage: heritageData || [],
    heritageError,
  };

  const mediaData = {
    texts: textsData || { lang: textLang, chapters: [] },
    videos: videosData || [],
    audios: audiosData || [],
    radioStations: radioData || [],
    photos: photosData || [],
    books: booksData || [],
    worldBank: worldBankData,
  };

  const value = {
    theme,
    toggleTheme,
    selectedCountry,
    selectedQid,
    selectedMeta,
    recentCountries,
    dashboardData,
    mediaData,
    sectionLoading,
    textLang,
    coreError,
    selectCountry,
    preloadCountry,
    cancelPreload,
    openExplorer,
    refreshDashboard,
    changeTextLang,
  };

  return <CultureContext.Provider value={value}>{children}</CultureContext.Provider>;
}

export function useCulture() {
  const ctx = useContext(CultureContext);
  if (!ctx) {
    throw new Error('useCulture must be used within a CultureProvider');
  }
  return ctx;
}
