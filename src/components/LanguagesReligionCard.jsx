import React from 'react';
import { Languages, Sparkles, ShieldCheck } from 'lucide-react';

/**
 * Safari OS Languages & Religion Card (wdt:P37, wdt:P2936, wdt:P3075, wd:Q66374263).
 */
export default function LanguagesReligionCard({ languages = [], religions = [] }) {
  const officialLanguages = languages.filter((l) => l.isOfficial);
  const spokenLanguages = languages.filter((l) => !l.isOfficial);

  return (
    <section className="panel-solid p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <span className="eyebrow">Cultural Depth</span>
            <h3 className="mt-1 text-lg font-bold text-ink flex items-center gap-2">
              <Languages className="h-4.5 w-4.5 text-gilt" strokeWidth={1.75} />
              <span>Languages &amp; Religion</span>
            </h3>
          </div>
          <span className="rounded-full border border-line bg-surface-muted px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
            Wikidata
          </span>
        </div>

        <div className="space-y-5">
          {/* Languages */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint mb-2.5">
              Languages ({languages.length})
            </h4>

            {languages.length === 0 ? (
              <p className="panel-subtle px-3.5 py-2.5 text-sm text-ink-faint">
                No language records returned for this country in Wikidata.
              </p>
            ) : (
              <div className="space-y-3">
                {officialLanguages.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {officialLanguages.map((lang) => (
                      <span
                        key={lang.qid || lang.label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-brand/50 bg-brand-soft px-3 py-1 text-xs font-semibold text-ink"
                        title="Official language (wdt:P37)"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-brand-strong" />
                        <span>{lang.label}</span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-brand-strong">
                          Official
                        </span>
                      </span>
                    ))}
                  </div>
                )}

                {spokenLanguages.length > 0 && (
                  <div>
                    {officialLanguages.length > 0 && (
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint mb-2">
                        Spoken &amp; Indigenous (wdt:P2936):
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                      {spokenLanguages.slice(0, 24).map((lang) => (
                        <span
                          key={lang.qid || lang.label}
                          className="inline-flex items-center rounded-full border border-line bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink-soft"
                        >
                          {lang.label}
                        </span>
                      ))}
                      {spokenLanguages.length > 24 && (
                        <span className="inline-flex items-center rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-ink-faint">
                          +{spokenLanguages.length - 24} MORE
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <hr className="border-line" />

          {/* Religions */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint mb-2.5 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-gilt" />
              <span>Religions &amp; Traditions ({religions.length})</span>
            </h4>

            {religions.length === 0 ? (
              <p className="panel-subtle px-3.5 py-2.5 text-sm text-ink-faint">
                No explicit official or country-linked religion entries indexed in Wikidata.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {religions.map((rel) => (
                  <span
                    key={rel.qid || rel.label}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                      rel.isOfficial
                        ? 'border-gilt bg-gilt-soft text-ink font-semibold'
                        : 'border-line bg-surface-muted text-ink-soft'
                    }`}
                  >
                    <span>{rel.label}</span>
                    {rel.isOfficial && (
                      <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-gilt">
                        Official
                      </span>
                    )}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
