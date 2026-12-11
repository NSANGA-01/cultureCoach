import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Search,
  Globe,
  ChevronDown,
  Shuffle,
  Check,
  X,
  Headphones,
  Film,
  BookOpen,
  Zap,
} from 'lucide-react';
import {
  COUNTRY_LIST,
  AFRICAN_COUNTRIES,
  WORLD_COUNTRIES,
  COUNTRY_META,
  COUNTRY_QIDS,
  REGIONS,
  AFRICAN_SUBREGIONS,
} from '../data/countries';

function matchesCountrySearch(country, normalizedQuery) {
  if (!normalizedQuery) return true;
  return (
    country.name.toLowerCase().includes(normalizedQuery) ||
    (country.frName && country.frName.toLowerCase().includes(normalizedQuery)) ||
    country.region.toLowerCase().includes(normalizedQuery) ||
    (country.subregion && country.subregion.toLowerCase().includes(normalizedQuery)) ||
    country.qid.toLowerCase().includes(normalizedQuery) ||
    (country.iso2 && country.iso2.toLowerCase() === normalizedQuery) ||
    (country.teaser && country.teaser.toLowerCase().includes(normalizedQuery))
  );
}

/**
 * Safari OS Bilingual Searchable Dropdown (Opaque chrome-aligned panel, 44px touch target).
 * Hovering an option preloads its data silently for instant navigation.
 */
export function CountryDropdown({
  selectedCountry,
  onSelectCountry,
  onPreloadCountry,
  onCancelPreload,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const { filteredAfrica, filteredWorld } = useMemo(() => {
    const q = query.trim().toLowerCase();
    return {
      filteredAfrica: AFRICAN_COUNTRIES.filter((c) => matchesCountrySearch(c, q)),
      filteredWorld: WORLD_COUNTRIES.filter((c) => matchesCountrySearch(c, q)),
    };
  }, [query]);

  const activeMeta = selectedCountry ? COUNTRY_META[selectedCountry] : null;
  const activeQid = selectedCountry ? COUNTRY_QIDS[selectedCountry] : null;

  const renderCountryOption = (country) => {
    const isSelected = country.name === selectedCountry;
    return (
      <li key={country.qid}>
        <button
          type="button"
          onClick={() => {
            onSelectCountry(country.name);
            setIsOpen(false);
          }}
          onMouseEnter={() => onPreloadCountry?.(country.name)}
          onMouseLeave={() => onCancelPreload?.()}
          className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
            isSelected
              ? 'bg-brand-soft text-ink font-semibold border border-brand/40'
              : 'text-ink-soft hover:bg-surface-muted hover:text-ink'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-lg leading-none">{country.emoji}</span>
            <div className="truncate">
              <span className="block truncate text-ink">
                {country.name}
                {country.frName && country.frName !== country.name && (
                  <span className="ml-1 text-xs font-normal text-ink-faint">
                    ({country.frName})
                  </span>
                )}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
                {country.subregion || country.region}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="font-mono text-[10px] text-ink-faint">{country.qid}</span>
            {isSelected && <Check className="h-4 w-4 text-brand-strong" />}
          </div>
        </button>
      </li>
    );
  };

  return (
    <div ref={containerRef} className="relative w-full sm:w-80">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="flex w-full min-h-11 items-center justify-between gap-2 rounded-[8px] border border-line bg-surface-muted px-3.5 py-2 text-left text-sm font-medium text-ink hover:border-gilt transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2 truncate">
          {activeMeta ? (
            <>
              <span className="text-base leading-none">{activeMeta.emoji}</span>
              <span className="font-semibold text-ink truncate">{selectedCountry}</span>
              <span className="rounded px-1.5 py-0.5 font-mono text-[10px] text-gilt bg-gilt-soft">
                {activeQid}
              </span>
            </>
          ) : (
            <>
              <Globe className="h-4 w-4 text-gilt shrink-0" />
              <span className="text-ink-faint truncate">Select from 54 Africa + 30 world...</span>
            </>
          )}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-ink-faint shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-full sm:w-96 overflow-hidden rounded-[10px] border border-line chrome-surface shadow-2xl">
          <div className="border-b border-line p-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search EN/FR (Rwanda, Sénégal, Kenya, Q1037)..."
                className="safari-input pl-9 pr-8 !min-h-10 text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <ul role="listbox" className="max-h-80 overflow-y-auto p-1.5 space-y-0.5">
            {filteredAfrica.length === 0 && filteredWorld.length === 0 ? (
              <li className="px-3 py-6 text-center text-xs text-ink-faint">
                No matching countries found.
              </li>
            ) : (
              <>
                {filteredAfrica.length > 0 && (
                  <>
                    <li className="sticky top-0 z-10 chrome-surface px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-gilt border-b border-line mb-1 flex items-center justify-between">
                      <span>Africa — Priority ({filteredAfrica.length})</span>
                      <span>54 Nations</span>
                    </li>
                    {filteredAfrica.map(renderCountryOption)}
                  </>
                )}

                {filteredWorld.length > 0 && (
                  <>
                    <li className="sticky top-0 z-10 mt-2 chrome-surface px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-faint border-b border-line mb-1">
                      Rest of the World ({filteredWorld.length})
                    </li>
                    {filteredWorld.map(renderCountryOption)}
                  </>
                )}
              </>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

/**
 * Safari OS Africa-First Explorer Grid with hover-intent preloading.
 */
export default function CountrySelector({
  selectedCountry,
  onSelectCountry,
  onPreloadCountry,
  onCancelPreload,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeRegion, setActiveRegion] = useState('Africa');
  const [activeAfricanSubregion, setActiveAfricanSubregion] = useState('All Africa');

  const filteredCountries = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return COUNTRY_LIST.filter((c) => {
      if (!matchesCountrySearch(c, q)) return false;
      if (q) return true;
      if (activeRegion === 'All') return true;
      if (activeRegion === 'Africa') {
        if (c.region !== 'Africa') return false;
        if (activeAfricanSubregion !== 'All Africa' && c.subregion !== activeAfricanSubregion) {
          return false;
        }
        return true;
      }
      return c.region === activeRegion;
    });
  }, [searchTerm, activeRegion, activeAfricanSubregion]);

  const handleRandomAfrica = () => {
    const pool = AFRICAN_COUNTRIES.filter((c) => c.name !== selectedCountry);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) onSelectCountry(pick.name);
  };

  const featuredAfrica = [
    'Rwanda',
    'Senegal',
    'Kenya',
    'Nigeria',
    'Ethiopia',
    'Ivory Coast',
    'Morocco',
    'Democratic Republic of the Congo',
    'Ghana',
    'South Africa',
  ];

  return (
    <div className="space-y-7 animate-safari-enter">
      {/* Safari OS Editorial Hero Panel */}
      <section className="panel-raised relative overflow-hidden p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{ background: 'var(--scrim-hero)' }}
        />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow">Africa First • All 54 Sovereign Nations</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-muted px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft">
              <Zap className="h-3 w-3 text-gilt" />
              <span>Preload + 6 Open APIs</span>
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-normal tracking-tight text-ink leading-[1.12]">
            Explore African &amp; World Cultures Live.
          </h1>

          <p className="text-base text-ink-soft leading-relaxed max-w-2xl">
            Verified encyclopedic facts, bilingual cultural essays (EN/FR), national anthems, live local radio stations, cultural videos, UNESCO heritage, and literature across all 54 African nations and 30 countries worldwide.
          </p>

          {/* Media Capability Indicators */}
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
            <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-line bg-surface-muted px-3 py-1.5">
              <BookOpen className="h-3.5 w-3.5 text-gilt" />
              Texts (EN / FR)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-line bg-surface-muted px-3 py-1.5">
              <Headphones className="h-3.5 w-3.5 text-brand-strong" />
              Anthems &amp; Live Radio
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-line bg-surface-muted px-3 py-1.5">
              <Film className="h-3.5 w-3.5 text-info-strong" />
              Cultural Videos
            </span>
          </div>

          {/* Spotlight African Nations + Primary CTA */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRandomAfrica}
              className="btn-primary"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Surprise Me (Africa)</span>
            </button>

            {featuredAfrica.map((name) => {
              const meta = COUNTRY_META[name];
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => onSelectCountry(name)}
                  onMouseEnter={() => onPreloadCountry?.(name)}
                  onMouseLeave={() => onCancelPreload?.()}
                  onFocus={() => onPreloadCountry?.(name)}
                  className="inline-flex items-center gap-1.5 min-h-10 rounded-full border border-line bg-surface-muted px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-soft hover:border-gilt hover:text-ink hover:bg-gilt-soft transition-colors cursor-pointer"
                >
                  <span>{meta?.emoji}</span>
                  <span>{name === 'Democratic Republic of the Congo' ? 'DR Congo' : name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Search & Region Filter Controls */}
      <div className="space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-lg">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search EN/FR (Rwanda, Sénégal, Côte d'Ivoire, Mali, Q1037)..."
              className="safari-input pl-10 pr-10"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {REGIONS.map((region) => {
              const active = !searchTerm && activeRegion === region;
              const isAfrica = region === 'Africa';
              const count =
                region === 'All'
                  ? COUNTRY_LIST.length
                  : COUNTRY_LIST.filter((c) => c.region === region).length;

              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveRegion(region);
                  }}
                  className={`min-h-11 rounded-[8px] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer ${
                    active
                      ? 'bg-brand border border-brand text-white'
                      : isAfrica
                        ? 'border border-gilt bg-gilt-soft text-ink hover:brightness-110'
                        : 'border border-line bg-surface-muted text-ink-soft hover:text-ink hover:border-gilt'
                  }`}
                >
                  {isAfrica ? `Africa (${count})` : `${region} (${count})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* African Sub-Region Filter Strip */}
        {!searchTerm && activeRegion === 'Africa' && (
          <div className="panel-solid flex flex-wrap items-center gap-1.5 px-4 py-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-gilt mr-2">
              African Sub-regions:
            </span>
            {AFRICAN_SUBREGIONS.map((sub) => {
              const active = activeAfricanSubregion === sub;
              const count =
                sub === 'All Africa'
                  ? AFRICAN_COUNTRIES.length
                  : AFRICAN_COUNTRIES.filter((c) => c.subregion === sub).length;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setActiveAfricanSubregion(sub)}
                  className={`rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-brand text-white font-bold'
                      : 'border border-line text-ink-soft hover:border-gilt hover:text-ink'
                  }`}
                >
                  {sub} ({count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
        <span>
          Showing <strong className="text-ink">{filteredCountries.length}</strong>{' '}
          {filteredCountries.length === 1 ? 'country' : 'countries'}
          {searchTerm
            ? ` matching “${searchTerm}”`
            : activeRegion === 'Africa'
              ? ` • ${activeAfricanSubregion}`
              : ''}
        </span>
        <span className="text-gilt">Hover any card to preload live data</span>
      </div>

      {/* Country Cards Grid */}
      {filteredCountries.length === 0 ? (
        <div className="panel-solid p-12 text-center space-y-3">
          <p className="text-base font-semibold text-ink">No countries matched your filter.</p>
          <p className="text-sm text-ink-faint">
            Clear your search query or return to all 54 African nations.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setActiveRegion('Africa');
              setActiveAfricanSubregion('All Africa');
            }}
            className="btn-primary mt-2"
          >
            Show All 54 African Nations
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredCountries.map((country) => {
            const isSelected = selectedCountry === country.name;
            const isAfrica = country.region === 'Africa';
            return (
              <button
                key={country.qid}
                type="button"
                onClick={() => onSelectCountry(country.name)}
                onMouseEnter={() => onPreloadCountry?.(country.name)}
                onMouseLeave={() => onCancelPreload?.()}
                onFocus={() => onPreloadCountry?.(country.name)}
                className={`panel-solid group flex flex-col justify-between p-5 text-left transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                  isSelected
                    ? '!border-brand ring-1 ring-brand/60'
                    : isAfrica
                      ? 'hover:!border-gilt'
                      : 'hover:!border-ink-faint'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-3xl leading-none" role="img" aria-label={country.name}>
                      {country.emoji}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] ${
                          isAfrica
                            ? 'bg-gilt-soft text-gilt border border-gilt/30'
                            : 'bg-surface-muted text-ink-faint border border-line'
                        }`}
                      >
                        {country.subregion || country.region}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3.5 text-lg font-bold text-ink group-hover:text-brand-strong transition-colors leading-snug">
                    {country.name}
                  </h3>
                  <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
                    <span>{country.qid}</span>
                    {country.frName && country.frName !== country.name && (
                      <>
                        <span>•</span>
                        <span className="truncate">{country.frName}</span>
                      </>
                    )}
                  </div>
                  <p className="mt-2.5 text-xs text-ink-soft leading-relaxed line-clamp-2">
                    {country.teaser}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-line flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-brand-strong">
                  <span>{isSelected ? 'Active' : 'Open Dashboard'}</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
