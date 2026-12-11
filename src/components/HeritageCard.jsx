import React, { useState } from 'react';
import { Landmark, ExternalLink, ImageOff } from 'lucide-react';

/**
 * Safari OS UNESCO World Heritage Card with scrimmed photo overlay and graceful fallback.
 */
export default function HeritageCard({ site }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(site.imageUrl) && !imgFailed;

  return (
    <article className="panel-subtle group flex flex-col overflow-hidden transition-all duration-200 hover:border-gilt">
      <div className="relative h-48 w-full overflow-hidden bg-surface-muted">
        {showImage ? (
          <>
            <img
              src={site.imageUrl}
              alt={site.label}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: 'var(--scrim-media)' }}
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-chrome text-ink-faint">
              {site.imageUrl ? (
                <ImageOff className="h-5 w-5" />
              ) : (
                <Landmark className="h-5 w-5 text-gilt" />
              )}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
              No Commons Photo
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/75 border border-white/15 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-white">
          <Landmark className="h-3 w-3 text-[#b08d42]" />
          <span>UNESCO</span>
        </div>

        {site.unescoId && (
          <span className="absolute top-3 right-3 rounded-[6px] bg-black/75 border border-white/15 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
            #{site.unescoId}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="text-base font-bold text-ink leading-snug group-hover:text-brand-strong transition-colors">
            {site.label}
          </h3>
          <p className="mt-1.5 text-sm text-ink-soft line-clamp-2 leading-relaxed">
            {site.description || 'Designated UNESCO World Heritage Site recorded in Wikidata.'}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-line flex items-center justify-between font-mono text-[11px]">
          <span className="text-ink-faint">{site.qid}</span>
          {site.wikidataUrl && (
            <a
              href={site.wikidataUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.06em] text-brand-strong underline underline-offset-2 hover:text-ink transition-colors"
            >
              <span>Wikidata</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
