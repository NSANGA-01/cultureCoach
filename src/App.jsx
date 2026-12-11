import React from 'react';
import { Compass, ExternalLink, Database, LayoutGrid, Sun, Moon } from 'lucide-react';
import { CultureProvider, useCulture } from './context/CultureContext';
import CountrySelector, { CountryDropdown } from './components/CountrySelector';
import CountryDashboard from './components/CountryDashboard';
import { COUNTRY_META } from './data/countries';

function CultureCoachShell() {
  const {
    theme,
    toggleTheme,
    selectedCountry,
    selectedQid,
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
  } = useCulture();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Opaque Safari OS Chrome Header (no backdrop blur per spec) */}
      <header className="sticky top-0 z-40 chrome-surface border-b">
        <div className="app-container flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3">
          <div className="flex items-center justify-between gap-3">
            {/* Brand Lockup: Icon + "Safari OS" JetBrains Mono bold tracking-[0.14em] uppercase */}
            <button
              type="button"
              onClick={openExplorer}
              className="group flex items-center gap-3 text-left cursor-pointer min-h-11 pr-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-gilt/60 bg-brand-soft text-ink group-hover:bg-brand group-hover:border-brand group-hover:text-white transition-colors">
                <Compass className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="leading-none">
                <span className="block font-mono text-sm font-bold tracking-[0.14em] uppercase text-ink">
                  Safari OS
                </span>
                <span className="mt-1 block font-mono text-[10px] tracking-[0.12em] uppercase text-gilt">
                  CultureCoach • Africa First
                </span>
              </div>
            </button>

            <div className="flex items-center gap-2 sm:hidden">
              {selectedCountry && (
                <button
                  type="button"
                  onClick={openExplorer}
                  className="btn-secondary !min-h-11 !px-3"
                  aria-label="Open country grid"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={toggleTheme}
                className="btn-ghost border border-line !min-h-11 !px-3"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? <Sun className="h-4 w-4 text-gilt" /> : <Moon className="h-4 w-4 text-gilt" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Recent history chips on desktop */}
            {recentCountries.length > 1 && (
              <div className="hidden xl:flex items-center gap-1.5 mr-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                  Recent:
                </span>
                {recentCountries.slice(0, 3).map((name) => {
                  const active = name === selectedCountry;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => selectCountry(name)}
                      onMouseEnter={() => preloadCountry(name)}
                      onMouseLeave={cancelPreload}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                        active
                          ? 'bg-brand text-white font-bold'
                          : 'border border-line text-ink-soft hover:text-ink hover:border-gilt'
                      }`}
                    >
                      <span>{COUNTRY_META[name]?.emoji}</span>
                      <span>
                        {name === 'Democratic Republic of the Congo' ? 'DR Congo' : name}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <CountryDropdown
              selectedCountry={selectedCountry}
              onSelectCountry={selectCountry}
              onPreloadCountry={preloadCountry}
              onCancelPreload={cancelPreload}
            />

            {/* Theme Switcher (Dark Default / Light Cream) */}
            <button
              type="button"
              onClick={toggleTheme}
              className="hidden sm:inline-flex items-center gap-1.5 min-h-11 px-3 rounded-[8px] border border-line text-ink-soft hover:text-ink hover:border-gilt font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors cursor-pointer shrink-0"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-gilt" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-gilt" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-container flex-1 py-8">
        {selectedCountry && selectedQid ? (
          <CountryDashboard
            countryName={selectedCountry}
            qid={selectedQid}
            dashboardData={dashboardData}
            mediaData={mediaData}
            sectionLoading={sectionLoading}
            textLang={textLang}
            onChangeTextLang={changeTextLang}
            coreError={coreError}
            onRetry={refreshDashboard}
            onSelectCountry={selectCountry}
            onPreloadCountry={preloadCountry}
            onCancelPreload={cancelPreload}
            onBackToExplorer={openExplorer}
          />
        ) : (
          <CountrySelector
            selectedCountry={selectedCountry}
            onSelectCountry={selectCountry}
            onPreloadCountry={preloadCountry}
            onCancelPreload={cancelPreload}
          />
        )}
      </main>

      {/* Opaque Safari OS Footer */}
      <footer className="chrome-surface border-t mt-14">
        <div className="app-container flex flex-col md:flex-row items-center justify-between gap-3 py-5 text-xs text-ink-faint">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1">
            <Database className="h-3.5 w-3.5 text-gilt shrink-0" />
            <span className="font-mono text-[11px] uppercase tracking-[0.08em]">Sources:</span>
            <a
              href="https://query.wikidata.org/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-ink-soft underline underline-offset-2 hover:text-brand-strong inline-flex items-center gap-0.5"
            >
              Wikidata SPARQL
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
            <span className="text-line">•</span>
            <a
              href="https://www.wikipedia.org/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink underline underline-offset-2"
            >
              Wikipedia (EN/FR)
            </a>
            <span className="text-line">•</span>
            <a
              href="https://commons.wikimedia.org/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink underline underline-offset-2"
            >
              Wikimedia Commons
            </a>
            <span className="text-line">•</span>
            <a
              href="https://www.radio-browser.info/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink underline underline-offset-2"
            >
              Radio Browser
            </a>
            <span className="text-line">•</span>
            <a
              href="https://openlibrary.org/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink underline underline-offset-2"
            >
              Open Library
            </a>
            <span className="text-line">•</span>
            <a
              href="https://data.worldbank.org/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink underline underline-offset-2"
            >
              World Bank
            </a>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint shrink-0">
            Safari OS • CultureCoach • 54 Africa + 30 World
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CultureProvider>
      <CultureCoachShell />
    </CultureProvider>
  );
}
