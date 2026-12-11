import React, { useState } from 'react';
import {
  Building2,
  Coins,
  Users,
  MessageSquareText,
  Landmark,
  AlertCircle,
  RefreshCw,
  ArrowLeft,
  ExternalLink,
  Code2,
  Maximize,
  Mountain,
  Quote,
  MapPin,
  BookOpen,
  Headphones,
  Film,
  Camera,
  Compass,
} from 'lucide-react';
import FactCard from './FactCard';
import HeritageCard from './HeritageCard';
import LanguagesReligionCard from './LanguagesReligionCard';
import NationalSymbolsCard from './NationalSymbolsCard';
import NeighborsCard from './NeighborsCard';
import CulturalTextsSection from './CulturalTextsSection';
import AudioHubSection from './AudioHubSection';
import VideoGallerySection from './VideoGallerySection';
import GalleryBooksSection from './GalleryBooksSection';
import {
  FactGridSkeleton,
  HeritageSectionSkeleton,
  CardSectionSkeleton,
} from './Skeletons';
import { COUNTRY_META } from '../data/countries';

function formatNumber(rawNum) {
  if (!rawNum) return null;
  const num = Number(rawNum);
  if (Number.isNaN(num)) return rawNum;
  return new Intl.NumberFormat('en-US').format(Math.round(num));
}

export default function CountryDashboard({
  countryName,
  qid,
  dashboardData,
  mediaData,
  sectionLoading,
  textLang,
  onChangeTextLang,
  coreError,
  onRetry,
  onSelectCountry,
  onPreloadCountry,
  onCancelPreload,
  onBackToExplorer,
}) {
  const [showSparqlPreview, setShowSparqlPreview] = useState(false);
  const meta = COUNTRY_META[countryName] || {
    region: 'World',
    subregion: '',
    emoji: '🌍',
    teaser: '',
  };

  const {
    facts = {},
    heritage = [],
    heritageError = null,
    languages = [],
    religions = [],
    ethnicGroups = [],
    dishes = [],
    symbols = {},
    neighbors = [],
    sampleSparql = '',
  } = dashboardData || {};

  const {
    texts = { lang: textLang, chapters: [] },
    videos = [],
    audios = [],
    radioStations = [],
    photos = [],
    books = [],
    worldBank = null,
  } = mediaData || {};

  const navSections = [
    { id: 'section-facts', label: 'Facts', icon: Building2 },
    { id: 'section-texts', label: 'Texts (EN/FR)', icon: BookOpen },
    { id: 'section-audio', label: 'Audio & Radio', icon: Headphones },
    { id: 'section-videos', label: 'Videos', icon: Film },
    { id: 'section-heritage', label: 'UNESCO Sites', icon: Landmark },
    { id: 'section-gallery', label: 'Photos & Books', icon: Camera },
    { id: 'section-neighbors', label: 'Neighbors', icon: Compass },
  ];

  const osmLink =
    worldBank?.latitude && worldBank?.longitude
      ? `https://www.openstreetmap.org/?mlat=${worldBank.latitude}&mlon=${worldBank.longitude}#map=6/${worldBank.latitude}/${worldBank.longitude}`
      : null;

  // Ambient hero photo from Wikimedia Commons (always overlaid with heavy Safari OS scrim)
  const ambientBackdrop = photos?.[0]?.thumbUrl || heritage?.[0]?.imageUrl || null;

  return (
    <div className="space-y-6 animate-safari-enter">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToExplorer}
          className="btn-ghost !px-3"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All 54 Africa + 30 World</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSparqlPreview((prev) => !prev)}
            className="btn-secondary !min-h-10"
          >
            <Code2 className="h-3.5 w-3.5 text-gilt" />
            <span>{showSparqlPreview ? 'Hide SPARQL' : 'Inspect SPARQL'}</span>
          </button>

          <button
            type="button"
            onClick={onRetry}
            title="Re-fetch live data from all open APIs"
            className="btn-ghost border border-line !min-h-10"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${sectionLoading.core ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Quick-Jump Section Bar */}
      <nav
        aria-label="Dashboard sections"
        className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
      >
        {navSections.map(({ id, label, icon: Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className="inline-flex shrink-0 items-center gap-1.5 min-h-10 rounded-full border border-line bg-surface-muted px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.07em] text-ink-soft hover:border-gilt hover:text-ink hover:bg-gilt-soft transition-colors"
          >
            <Icon className="h-3.5 w-3.5 text-gilt" />
            <span>{label}</span>
          </a>
        ))}
      </nav>

      {/* Collapsible SPARQL Inspector */}
      {showSparqlPreview && sampleSparql && (
        <div className="panel-raised p-5 border-gilt/40">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="eyebrow">Live Wikidata SPARQL ({qid})</span>
            <a
              href={`https://query.wikidata.org/#${encodeURIComponent(sampleSparql)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.06em] text-info-strong underline underline-offset-2 hover:text-ink"
            >
              <span>Open Query Service</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <pre className="overflow-x-auto rounded-[8px] bg-surface-muted border border-line p-4 text-xs font-mono leading-relaxed text-ink-soft">
            <code>{sampleSparql}</code>
          </pre>
        </div>
      )}

      {/* 1. ZERO-LATENCY OPTIMISTIC COUNTRY HEADER + STREAMED FACTS */}
      <section
        id="section-facts"
        className="scroll-mt-24 panel-raised overflow-hidden"
      >
        <div className="relative border-b border-line p-6 sm:p-8 overflow-hidden">
          {ambientBackdrop && (
            <img
              src={ambientBackdrop}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 scale-105"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: 'var(--scrim-hero)' }}
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="eyebrow">{meta.subregion || meta.region}</span>
                {meta.iso2 && (
                  <span className="rounded-[6px] border border-line bg-surface-muted px-2 py-0.5 font-mono text-[11px] uppercase text-ink-soft">
                    ISO: {meta.iso2}
                  </span>
                )}
                <a
                  href={`https://www.wikidata.org/wiki/${qid}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-[6px] border border-line bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink-soft hover:border-gilt hover:text-ink transition-colors"
                >
                  <span>wd:{qid}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                {osmLink && (
                  <a
                    href={osmLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-[6px] border border-accent/50 bg-info-soft px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-info-strong hover:brightness-110 transition-all"
                  >
                    <MapPin className="h-3 w-3" />
                    <span>Map</span>
                  </a>
                )}
              </div>

              <div className="flex items-center gap-3.5">
                <span className="text-4xl sm:text-5xl leading-none" role="img" aria-label={countryName}>
                  {meta.emoji}
                </span>
                <div>
                  <h1 className="font-display text-3xl sm:text-5xl font-normal text-ink tracking-tight leading-[1.1]">
                    {facts.countryLabel || countryName}
                  </h1>
                  {meta.frName && meta.frName !== (facts.countryLabel || countryName) && (
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-gilt mt-1">
                      {meta.frName}
                    </p>
                  )}
                  {facts.officialName && facts.officialName !== (facts.countryLabel || countryName) && (
                    <p className="text-sm text-ink-faint mt-1">
                      Official name: <span className="text-ink-soft font-medium">{facts.officialName}</span>
                    </p>
                  )}
                </div>
              </div>

              <p className="text-base text-ink-soft leading-relaxed">
                {facts.description
                  ? facts.description.charAt(0).toUpperCase() + facts.description.slice(1) + '.'
                  : meta.teaser || 'Sovereign nation profiled live via Wikidata open knowledge.'}
              </p>

              {facts.motto && (
                <p className="inline-flex items-center gap-2 rounded-[8px] border border-gilt/40 bg-gilt-soft px-3.5 py-1.5 text-xs text-ink italic">
                  <Quote className="h-3.5 w-3.5 text-gilt shrink-0" />
                  <span>National Motto: “{facts.motto}”</span>
                </p>
              )}
            </div>

            {symbols.flagImageUrl ? (
              <div className="shrink-0 self-start md:self-center">
                <img
                  src={symbols.flagImageUrl}
                  alt={`Flag of ${countryName}`}
                  className="h-24 sm:h-28 w-auto rounded-[8px] border border-line shadow-md object-contain bg-surface-muted"
                />
              </div>
            ) : sectionLoading.core ? (
              <div className="h-24 w-36 rounded-[8px] skeleton-block animate-pulse shrink-0" />
            ) : null}
          </div>
        </div>

        {/* Core Facts Area */}
        <div className="p-6 sm:p-7">
          {coreError && !facts.capital ? (
            <div className="rounded-[8px] border border-danger bg-brand-soft p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-brand-strong shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink">
                    Wikidata Connection Issue
                  </p>
                  <p className="text-sm text-ink-soft mt-0.5">{coreError}</p>
                </div>
              </div>
              <button type="button" onClick={onRetry} className="btn-primary shrink-0">
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            </div>
          ) : sectionLoading.core ? (
            <FactGridSkeleton />
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                  <span className="eyebrow">Verified Facts • Wikidata</span>
                  <h2 className="mt-1 text-lg font-bold text-ink">Country Facts</h2>
                </div>
                {worldBank?.incomeLevel && (
                  <span className="rounded-full border border-line bg-surface-muted px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
                    World Bank: {worldBank.region} • {worldBank.incomeLevel}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <FactCard
                  icon={Building2}
                  label="Capital City"
                  value={facts.capital || worldBank?.capitalCity || 'Not listed'}
                  subValue={facts.officialName ? `Official: ${facts.officialName}` : 'wdt:P36'}
                  accent="gilt"
                />
                <FactCard
                  icon={MessageSquareText}
                  label="Official Language(s)"
                  value={
                    facts.officialLanguages?.length > 0
                      ? facts.officialLanguages.join(', ')
                      : 'None declared at federal level'
                  }
                  subValue={
                    facts.officialLanguages?.length > 1
                      ? `${facts.officialLanguages.length} official languages`
                      : 'wdt:P37'
                  }
                  accent="brand"
                />
                <FactCard
                  icon={Coins}
                  label="Currency"
                  value={facts.currencies?.length > 0 ? facts.currencies.join(', ') : 'Not listed'}
                  subValue="Legal tender (wdt:P38)"
                  accent="success"
                />
                <FactCard
                  icon={Users}
                  label="Population"
                  value={formatNumber(facts.population)}
                  subValue={facts.demonym ? `Demonym: ${facts.demonym}` : 'Census / estimate (wdt:P1082)'}
                  accent="cobalt"
                />
                {facts.areaKm2 && (
                  <FactCard
                    icon={Maximize}
                    label="Total Area"
                    value={`${formatNumber(facts.areaKm2)} km²`}
                    subValue="Surface area (wdt:P2046)"
                    accent="success"
                  />
                )}
                {facts.highestPoint && (
                  <FactCard
                    icon={Mountain}
                    label="Highest Point"
                    value={facts.highestPoint}
                    subValue="Geographic summit (wdt:P610)"
                    accent="gilt"
                  />
                )}
              </div>
            </>
          )}
        </div>
      </section>

      {/* 2. Cultural Texts & Essays (Wikipedia EN/FR + Peoples & Gastronomy) */}
      <div id="section-texts" className="scroll-mt-24">
        <CulturalTextsSection
          countryName={countryName}
          texts={texts}
          textLang={textLang}
          onChangeTextLang={onChangeTextLang}
          loadingTexts={sectionLoading.texts}
          ethnicGroups={ethnicGroups}
          dishes={dishes}
        />
      </div>

      {/* 3. Audio, Anthems, Music & Live Local Radio */}
      <div id="section-audio" className="scroll-mt-24">
        <AudioHubSection
          countryName={countryName}
          symbols={symbols}
          audios={audios}
          radioStations={radioStations}
          loadingAudio={sectionLoading.audio}
          loadingRadio={sectionLoading.radio}
        />
      </div>

      {/* 4. Cultural Videos */}
      <div id="section-videos" className="scroll-mt-24">
        <VideoGallerySection
          countryName={countryName}
          videos={videos}
          loadingVideos={sectionLoading.videos}
        />
      </div>

      {/* 5. Cultural Heritage (UNESCO World Heritage Sites) */}
      <section id="section-heritage" className="scroll-mt-24 panel-solid p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
          <div>
            <span className="eyebrow">UNESCO World Heritage • wd:Q9259</span>
            <h2 className="mt-1 text-lg font-bold text-ink">Cultural Heritage</h2>
          </div>
          <span className="self-start sm:self-auto rounded-full border border-gilt/40 bg-gilt-soft px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-gilt">
            Wikidata + Commons
          </span>
        </div>
        <p className="text-sm text-ink-faint mb-5">
          Recognized World Heritage monuments and natural landscapes in {countryName}.
        </p>

        {sectionLoading.heritage ? (
          <HeritageSectionSkeleton />
        ) : heritageError ? (
          <div className="rounded-[8px] border border-danger bg-brand-soft p-4 text-sm text-ink-soft">
            Could not load World Heritage Sites right now ({heritageError}). Click Refresh above to retry.
          </div>
        ) : heritage.length === 0 ? (
          <div className="panel-subtle p-8 text-center">
            <Landmark className="mx-auto h-6 w-6 text-ink-faint mb-2" />
            <p className="text-sm text-ink-soft">
              No World Heritage Sites found for this country in Wikidata.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {heritage.map((site) => (
              <HeritageCard key={site.qid || site.label} site={site} />
            ))}
          </div>
        )}
      </section>

      {/* 6. Languages & Religion + National Symbols */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sectionLoading.links ? (
          <CardSectionSkeleton rows={3} />
        ) : (
          <LanguagesReligionCard languages={languages} religions={religions} />
        )}
        {sectionLoading.core ? (
          <CardSectionSkeleton rows={3} />
        ) : (
          <NationalSymbolsCard symbols={symbols} />
        )}
      </div>

      {/* 7. Visual Culture Gallery & Open Library Books */}
      <div id="section-gallery" className="scroll-mt-24">
        <GalleryBooksSection
          countryName={countryName}
          photos={photos}
          books={books}
          loadingPhotos={sectionLoading.photos}
          loadingBooks={sectionLoading.books}
        />
      </div>

      {/* 8. Neighbors & Cultural Exchange */}
      <div id="section-neighbors" className="scroll-mt-24">
        {sectionLoading.links ? (
          <CardSectionSkeleton rows={2} />
        ) : (
          <NeighborsCard
            neighbors={neighbors}
            currentCountryQid={qid}
            onSelectCountry={onSelectCountry}
            onPreloadCountry={onPreloadCountry}
            onCancelPreload={onCancelPreload}
          />
        )}
      </div>
    </div>
  );
}
