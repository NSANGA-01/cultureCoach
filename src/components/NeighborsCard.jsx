import React, { useState, useEffect } from 'react';
import { Compass, ArrowUpRight, Info, ExternalLink, X } from 'lucide-react';
import { QID_TO_COUNTRY, COUNTRY_META, COUNTRY_LIST } from '../data/countries';

/**
 * Safari OS Neighbors Card with hover preloading and graceful unmapped notice.
 */
export default function NeighborsCard({
  neighbors = [],
  currentCountryQid,
  onSelectCountry,
  onPreloadCountry,
  onCancelPreload,
}) {
  const [unavailableNeighbor, setUnavailableNeighbor] = useState(null);

  useEffect(() => {
    setUnavailableNeighbor(null);
  }, [currentCountryQid]);

  const handleNeighborClick = (neighbor) => {
    const mappedName = QID_TO_COUNTRY[neighbor.qid];
    if (mappedName) {
      setUnavailableNeighbor(null);
      onSelectCountry(mappedName);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setUnavailableNeighbor(neighbor);
    }
  };

  return (
    <section className="panel-solid p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
        <div>
          <span className="eyebrow">Geography &amp; Exchange</span>
          <h3 className="mt-1 text-lg font-bold text-ink flex items-center gap-2">
            <Compass className="h-4.5 w-4.5 text-gilt" strokeWidth={1.75} />
            <span>Neighbors &amp; Cultural Exchange</span>
          </h3>
        </div>
        <span className="self-start sm:self-auto rounded-full border border-line bg-surface-muted px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
          {neighbors.length} bordering {neighbors.length === 1 ? 'nation' : 'nations'}
        </span>
      </div>
      <p className="text-sm text-ink-faint mb-5">
        Hover any neighbor to preload its dashboard, or click to jump across borders. All 54 African nations are connected.
      </p>

      {neighbors.length === 0 ? (
        <div className="panel-subtle p-5 text-center">
          <p className="text-sm text-ink-soft">
            No land-bordering countries recorded in Wikidata (island nation or maritime borders only).
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2.5">
          {neighbors.map((neighbor) => {
            const mappedName = QID_TO_COUNTRY[neighbor.qid];
            const meta = mappedName ? COUNTRY_META[mappedName] : null;
            const isSelectedUnmapped = unavailableNeighbor?.qid === neighbor.qid;

            if (mappedName) {
              return (
                <button
                  key={neighbor.qid}
                  type="button"
                  onClick={() => handleNeighborClick(neighbor)}
                  onMouseEnter={() => onPreloadCountry?.(mappedName)}
                  onMouseLeave={() => onCancelPreload?.()}
                  onFocus={() => onPreloadCountry?.(mappedName)}
                  className="group inline-flex items-center gap-2 min-h-10 rounded-full border border-gilt/60 bg-gilt-soft hover:bg-brand hover:border-brand px-4 py-1.5 text-sm font-semibold text-ink hover:text-white transition-colors cursor-pointer"
                  title={`Explore ${mappedName} (${neighbor.qid})`}
                >
                  {meta?.emoji && <span>{meta.emoji}</span>}
                  <span>{neighbor.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gilt group-hover:text-white transition-colors" />
                </button>
              );
            }

            return (
              <button
                key={neighbor.qid}
                type="button"
                onClick={() => handleNeighborClick(neighbor)}
                className={`inline-flex items-center gap-1.5 min-h-10 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  isSelectedUnmapped
                    ? 'border-warning bg-gilt-soft text-ink'
                    : 'border-line bg-surface-muted text-ink-faint hover:text-ink hover:border-ink-faint'
                }`}
                title={`${neighbor.label} (${neighbor.qid}) — Click for catalog status`}
              >
                <span>{neighbor.label}</span>
                <span className="font-mono text-[10px]">{neighbor.qid}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Explicit Safari OS Warning Banner for unmapped neighbors */}
      {unavailableNeighbor && (
        <div
          role="status"
          className="mt-4 flex items-start justify-between gap-3 rounded-[8px] border border-warning bg-gilt-soft px-4 py-3 text-sm text-ink"
        >
          <div className="flex items-start gap-2.5">
            <Info className="h-4.5 w-4.5 text-gilt shrink-0 mt-0.5" />
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.08em]">
                Not available in MVP catalog — {unavailableNeighbor.label} ({unavailableNeighbor.qid})
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                CultureCoach covers all 54 African nations plus 30 world countries ({COUNTRY_LIST.length} total). Select any gold-bordered neighbor or{' '}
                <a
                  href={`https://www.wikidata.org/wiki/${unavailableNeighbor.qid}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 underline underline-offset-2 font-semibold text-brand-strong hover:text-ink"
                >
                  inspect {unavailableNeighbor.label} on Wikidata
                  <ExternalLink className="h-3 w-3" />
                </a>
                .
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setUnavailableNeighbor(null)}
            className="rounded-[6px] p-1 text-ink-soft hover:text-ink cursor-pointer"
            aria-label="Dismiss notice"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
