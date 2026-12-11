import React, { useState, useEffect } from 'react';
import { BookOpen, ExternalLink, Utensils, Users2, Globe2 } from 'lucide-react';

/**
 * Safari OS Cultural Reading Room (Wikipedia EN/FR + Peoples & Gastronomy).
 */
export default function CulturalTextsSection({
  countryName,
  texts,
  textLang,
  onChangeTextLang,
  loadingTexts,
  ethnicGroups = [],
  dishes = [],
}) {
  const chapters = texts?.chapters || [];
  const [activeChapterId, setActiveChapterId] = useState(null);

  useEffect(() => {
    if (chapters.length > 0) {
      setActiveChapterId(chapters[0].id);
    } else {
      setActiveChapterId(null);
    }
  }, [countryName, textLang, chapters.length]);

  const activeChapter = chapters.find((c) => c.id === activeChapterId) || chapters[0] || null;

  return (
    <section className="panel-solid p-6 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="eyebrow">Encyclopedic Texts • Wikipedia EN / FR</span>
          <h2 className="mt-1 text-lg font-bold text-ink flex items-center gap-2">
            <BookOpen className="h-4.5 w-4.5 text-gilt" strokeWidth={1.75} />
            <span>Cultural Texts &amp; Essays</span>
          </h2>
          <p className="mt-1 text-sm text-ink-faint">
            Multi-chapter reading room covering culture, arts, music, history, and society.
          </p>
        </div>

        {/* EN / FR Reader Language Switch */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
            <Globe2 className="h-3.5 w-3.5 text-gilt" />
            <span>Lang:</span>
          </span>
          <div className="inline-flex rounded-[8px] border border-line bg-surface-muted p-0.5">
            <button
              type="button"
              onClick={() => onChangeTextLang('en')}
              className={`min-h-9 rounded-[6px] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                textLang === 'en'
                  ? 'bg-brand text-white'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeTextLang('fr')}
              className={`min-h-9 rounded-[6px] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                textLang === 'fr'
                  ? 'bg-brand text-white'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              FR
            </button>
          </div>
        </div>
      </div>

      {/* Reading Area */}
      {loadingTexts ? (
        <div className="animate-pulse space-y-4">
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-9 w-28 rounded-full skeleton-block" />
            ))}
          </div>
          <div className="panel-subtle p-6 space-y-3">
            <div className="h-5 w-56 skeleton-block" />
            <div className="h-4 w-full skeleton-block" />
            <div className="h-4 w-11/12 skeleton-block" />
            <div className="h-4 w-4/5 skeleton-block" />
          </div>
        </div>
      ) : chapters.length === 0 ? (
        <div className="panel-subtle p-6 text-center text-sm text-ink-faint">
          No cultural text chapters returned for {countryName} in {textLang.toUpperCase()} Wikipedia. Try switching languages above.
        </div>
      ) : (
        <div className="space-y-4">
          {/* Chapter Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {chapters.map((chapter) => {
              const isActive = activeChapter?.id === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveChapterId(chapter.id)}
                  className={`min-h-9 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-brand text-white font-bold'
                      : 'border border-line bg-surface-muted text-ink-soft hover:border-gilt hover:text-ink'
                  }`}
                >
                  {chapter.title}
                </button>
              );
            })}
          </div>

          {/* Active Chapter Reader Card */}
          {activeChapter && (
            <article className="panel-subtle p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-line">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-[6px] border border-gilt/40 bg-gilt-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-gilt">
                    {activeChapter.badge}
                  </span>
                  <h3 className="text-lg font-bold text-ink">{activeChapter.title}</h3>
                </div>

                {activeChapter.sourceUrl && (
                  <a
                    href={activeChapter.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.06em] text-brand-strong underline underline-offset-2 hover:text-ink"
                  >
                    <span>Full article</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <div className="space-y-3.5 text-[15px] leading-[1.75] text-ink-soft max-w-4xl">
                {activeChapter.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </article>
          )}
        </div>
      )}

      {/* Wikidata Peoples & Gastronomy Highlights */}
      {(ethnicGroups.length > 0 || dishes.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-line">
          {ethnicGroups.length > 0 && (
            <div className="panel-subtle p-4">
              <div className="flex items-center gap-2 mb-2.5">
                <Users2 className="h-4 w-4 text-gilt" />
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                  Peoples &amp; Cultural Communities (wdt:P172)
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ethnicGroups.map((group) => (
                  <span
                    key={group.qid}
                    className="rounded-full border border-line bg-chrome px-2.5 py-1 text-xs font-medium text-ink-soft"
                  >
                    {group.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {dishes.length > 0 && (
            <div className="panel-subtle p-4">
              <div className="flex items-center gap-2 mb-2.5">
                <Utensils className="h-4 w-4 text-brand-strong" />
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                  Traditional Dishes &amp; Gastronomy
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {dishes.map((dish) =>
                  dish.wikidataUrl ? (
                    <a
                      key={dish.qid}
                      href={dish.wikidataUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-gilt/40 bg-gilt-soft px-2.5 py-1 text-xs font-medium text-ink hover:border-gilt transition-colors"
                    >
                      <span>{dish.label}</span>
                      <ExternalLink className="h-2.5 w-2.5 text-gilt" />
                    </a>
                  ) : (
                    <span
                      key={dish.qid}
                      className="rounded-full border border-gilt/40 bg-gilt-soft px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {dish.label}
                    </span>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
