import React, { useState, useEffect } from 'react';
import { Film, Play, Clock, ExternalLink, X, Maximize2 } from 'lucide-react';

function formatVideoDuration(seconds) {
  if (!seconds || Number.isNaN(seconds)) return null;
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Safari OS Cultural Videos & Field Clips powered by Wikimedia Commons Video API.
 */
export default function VideoGallerySection({ countryName, videos = [], loadingVideos }) {
  const [theaterVideo, setTheaterVideo] = useState(null);
  const [playingInlineId, setPlayingInlineId] = useState(null);

  useEffect(() => {
    setTheaterVideo(null);
    setPlayingInlineId(null);
  }, [countryName]);

  return (
    <section className="panel-solid p-6 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
        <div>
          <span className="eyebrow">Motion &amp; Field Footage • Wikimedia Commons</span>
          <h2 className="mt-1 text-lg font-bold text-ink flex items-center gap-2">
            <Film className="h-4.5 w-4.5 text-info-strong" strokeWidth={1.75} />
            <span>Cultural Videos &amp; Field Clips</span>
          </h2>
        </div>
        <span className="self-start sm:self-auto rounded-full border border-accent/40 bg-info-soft px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-info-strong">
          HTML5 Video
        </span>
      </div>
      <p className="text-sm text-ink-faint mb-5">
        Watch open-licensed performances, dances, craftsmanship, markets, and landscapes from {countryName}.
      </p>

      {loadingVideos ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="panel-subtle overflow-hidden">
              <div className="aspect-video w-full skeleton-block !rounded-none" />
              <div className="p-4 space-y-2">
                <div className="h-4 w-3/4 skeleton-block" />
                <div className="h-3 w-full skeleton-block" />
              </div>
            </div>
          ))}
        </div>
      ) : videos.length === 0 ? (
        <div className="panel-subtle p-8 text-center">
          <Film className="mx-auto h-6 w-6 text-ink-faint mb-2" />
          <p className="text-sm text-ink-soft">
            No open-licensed videos indexed on Wikimedia Commons for {countryName} yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {videos.map((video) => {
            const isInlineActive = playingInlineId === video.id;
            const durationText = formatVideoDuration(video.duration);

            return (
              <article
                key={video.id}
                className="panel-subtle group flex flex-col overflow-hidden transition-all hover:border-gilt"
              >
                <div className="relative aspect-video w-full bg-black overflow-hidden">
                  {isInlineActive ? (
                    <video
                      controls
                      autoPlay
                      playsInline
                      poster={video.thumbUrl || undefined}
                      className="h-full w-full object-contain bg-black"
                    >
                      <source src={video.url} type={video.mime} />
                      Your browser does not support embedded WebM/Ogg videos.
                    </video>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingInlineId(video.id)}
                      className="relative h-full w-full block text-left cursor-pointer"
                      aria-label={`Play video: ${video.title}`}
                    >
                      {video.thumbUrl ? (
                        <img
                          src={video.thumbUrl}
                          alt={video.title}
                          loading="lazy"
                          className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-black text-ink-faint">
                          <Film className="h-10 w-10" />
                        </div>
                      )}

                      <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ background: 'var(--scrim-media)' }}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        </div>
                      </div>

                      {durationText && (
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-[6px] bg-black/80 border border-white/15 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                          <Clock className="h-3 w-3 text-[#b08d42]" />
                          <span>{durationText}</span>
                        </span>
                      )}
                    </button>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-semibold text-sm text-ink line-clamp-2 leading-snug">
                      {video.title}
                    </h3>
                    {video.description && (
                      <p className="mt-1.5 text-xs text-ink-faint line-clamp-2 leading-relaxed">
                        {video.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-line flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.06em]">
                    <button
                      type="button"
                      onClick={() => setTheaterVideo(video)}
                      className="inline-flex items-center gap-1 font-bold text-brand-strong hover:text-ink cursor-pointer"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>Theater</span>
                    </button>
                    <a
                      href={video.commonsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-ink-faint hover:text-ink"
                    >
                      <span>{video.license}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Opaque Safari OS Theater Modal */}
      {theaterVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setTheaterVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-[10px] border border-line chrome-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
              <div className="min-w-0">
                <h3 className="font-bold text-base text-ink truncate">{theaterVideo.title}</h3>
                <p className="font-mono text-[11px] text-ink-faint truncate">
                  {theaterVideo.artist ? `${theaterVideo.artist} • ` : ''}
                  {theaterVideo.license}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTheaterVideo(null)}
                className="btn-ghost !min-h-10 !px-2.5"
                aria-label="Close video player"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <video
                key={theaterVideo.id}
                controls
                autoPlay
                playsInline
                poster={theaterVideo.thumbUrl || undefined}
                className="h-full w-full"
              >
                <source src={theaterVideo.url} type={theaterVideo.mime} />
              </video>
            </div>

            {theaterVideo.description && (
              <div className="px-5 py-3.5 text-xs text-ink-soft border-t border-line flex items-center justify-between gap-4">
                <p className="line-clamp-2">{theaterVideo.description}</p>
                <a
                  href={theaterVideo.commonsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 inline-flex items-center gap-1 font-mono uppercase tracking-[0.06em] font-semibold text-brand-strong underline underline-offset-2 hover:text-ink"
                >
                  <span>Commons</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
