import React, { useState } from 'react';
import { Award, Music, Calendar, ExternalLink, Shield } from 'lucide-react';

/**
 * Safari OS National Symbols & Identity Card.
 */
export default function NationalSymbolsCard({ symbols }) {
  const [flagError, setFlagError] = useState(false);
  const [coaError, setCoaError] = useState(false);

  return (
    <section className="panel-solid p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <span className="eyebrow">Civic Identity</span>
            <h3 className="mt-1 text-lg font-bold text-ink flex items-center gap-2">
              <Award className="h-4.5 w-4.5 text-gilt" strokeWidth={1.75} />
              <span>National Symbols &amp; Identity</span>
            </h3>
          </div>
          <span className="rounded-full border border-line bg-surface-muted px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
            Heraldry
          </span>
        </div>

        {/* Flag and Coat of Arms */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          <div className="panel-subtle p-4 flex flex-col items-center justify-center text-center">
            <div className="h-24 flex items-center justify-center mb-2.5">
              {symbols?.flagImageUrl && !flagError ? (
                <img
                  src={symbols.flagImageUrl}
                  alt={symbols.flagLabel || 'National flag'}
                  onError={() => setFlagError(true)}
                  className="max-h-24 w-auto rounded-[6px] border border-line object-contain"
                />
              ) : (
                <div className="flex h-20 w-32 items-center justify-center rounded-[6px] border border-dashed border-line text-xs text-ink-faint">
                  Flag unavailable
                </div>
              )}
            </div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              National Flag
            </p>
            {symbols?.flagLabel && (
              <p className="mt-0.5 text-xs text-ink-soft font-medium capitalize">
                {symbols.flagLabel}
              </p>
            )}
          </div>

          <div className="panel-subtle p-4 flex flex-col items-center justify-center text-center">
            <div className="h-24 flex items-center justify-center mb-2.5">
              {symbols?.coatOfArmsUrl && !coaError ? (
                <img
                  src={symbols.coatOfArmsUrl}
                  alt="National coat of arms or emblem"
                  onError={() => setCoaError(true)}
                  className="max-h-24 w-auto object-contain"
                />
              ) : (
                <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-dashed border-line text-[10px] font-mono uppercase text-ink-faint px-2">
                  <Shield className="h-5 w-5 mb-0.5 text-ink-faint" />
                  <span>None</span>
                </div>
              )}
            </div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              Coat of Arms / Emblem
            </p>
            <p className="mt-0.5 text-xs text-ink-faint">
              {symbols?.coatOfArmsLabel || (symbols?.coatOfArmsUrl ? 'State seal (wdt:P94)' : 'Not listed')}
            </p>
          </div>
        </div>

        {/* Anthem & Inception */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="panel-subtle p-3.5 flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-brand/35 bg-brand-soft text-brand-strong">
              <Music className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                National Anthem
              </p>
              <p className="mt-0.5 text-sm font-semibold text-ink break-words">
                {symbols?.anthem || <span className="italic font-normal text-ink-faint">Not listed</span>}
              </p>
            </div>
          </div>

          <div className="panel-subtle p-3.5 flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-gilt/35 bg-gilt-soft text-gilt">
              <Calendar className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                Founding / Inception
              </p>
              <p className="mt-0.5 text-sm font-semibold text-ink">
                {symbols?.inception || <span className="italic font-normal text-ink-faint">Not listed</span>}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Wikipedia (EN & FR) & Commons Links */}
      <div className="mt-5 pt-4 border-t border-line flex flex-wrap items-center gap-2.5">
        {symbols?.wikipediaUrl && (
          <a
            href={symbols.wikipediaUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary !min-h-10"
          >
            <span>Wikipedia EN</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
        {symbols?.frWikipediaUrl && (
          <a
            href={symbols.frWikipediaUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary !min-h-10"
          >
            <span>Wikipédia FR</span>
            <ExternalLink className="h-3.5 w-3.5 text-gilt" />
          </a>
        )}
        {symbols?.commonsGallery && (
          <a
            href={`https://commons.wikimedia.org/wiki/${encodeURIComponent(symbols.commonsGallery)}`}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost border border-line !min-h-10"
          >
            <span>Commons</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </section>
  );
}
