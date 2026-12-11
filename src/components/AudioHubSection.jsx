import React, { useState, useEffect } from 'react';
import {
  Headphones,
  Radio,
  Music,
  Volume2,
  ExternalLink,
  Square,
  Play,
  AlertCircle,
} from 'lucide-react';

function formatDuration(seconds) {
  if (!seconds || Number.isNaN(seconds)) return null;
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Safari OS Audio & Soundscapes Hub:
 * 1. Official National Anthem & Pronunciation (Wikidata P51 / P443)
 * 2. Live Local Radio Streams (Radio Browser API)
 * 3. Traditional Music & Native Voices (Wikimedia Commons API)
 */
export default function AudioHubSection({
  countryName,
  symbols,
  audios = [],
  radioStations = [],
  loadingAudio,
  loadingRadio,
}) {
  const [activeRadio, setActiveRadio] = useState(null);
  const [radioError, setRadioError] = useState(false);

  useEffect(() => {
    setActiveRadio(null);
    setRadioError(false);
  }, [countryName]);

  const hasWikidataAudio = Boolean(symbols?.anthemAudioUrl || symbols?.pronunciationAudioUrl);

  return (
    <section className="panel-solid p-6 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="eyebrow">Soundscapes • Anthems, Voices &amp; Live Radio</span>
          <h2 className="mt-1 text-lg font-bold text-ink flex items-center gap-2">
            <Headphones className="h-4.5 w-4.5 text-brand-strong" strokeWidth={1.75} />
            <span>Audio, Music &amp; Live Local Radio</span>
          </h2>
          <p className="mt-1 text-sm text-ink-faint">
            Stream national anthems, traditional music, native pronunciations, and live radio stations from {countryName}.
          </p>
        </div>

        <span className="self-start sm:self-auto rounded-full border border-line bg-surface-muted px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
          Wikidata + Commons + Radio Browser
        </span>
      </div>

      {/* 1. Featured Official National Anthem & Pronunciation */}
      {hasWikidataAudio && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {symbols.anthemAudioUrl && (
            <div className="panel-subtle border-brand/40 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-brand text-white">
                    <Music className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-gilt">
                      National Anthem Audio
                    </p>
                    <h3 className="font-semibold text-ink text-sm">
                      {symbols.anthem || `Anthem of ${countryName}`}
                    </h3>
                  </div>
                </div>
                <span className="rounded-[6px] bg-brand-soft px-2 py-0.5 font-mono text-[10px] text-brand-strong">
                  wdt:P51
                </span>
              </div>
              <audio
                controls
                preload="none"
                src={symbols.anthemAudioUrl}
                className="w-full h-10"
              >
                Your browser does not support embedded audio playback.
              </audio>
            </div>
          )}

          {symbols.pronunciationAudioUrl && (
            <div className="panel-subtle border-accent/40 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-info-soft text-info-strong border border-accent/40">
                    <Volume2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-info-strong">
                      Spoken Pronunciation
                    </p>
                    <h3 className="font-semibold text-ink text-sm">
                      Pronouncing “{countryName}”
                    </h3>
                  </div>
                </div>
                <span className="rounded-[6px] bg-info-soft px-2 py-0.5 font-mono text-[10px] text-info-strong">
                  wdt:P443
                </span>
              </div>
              <audio
                controls
                preload="none"
                src={symbols.pronunciationAudioUrl}
                className="w-full h-10"
              >
                Your browser does not support embedded audio playback.
              </audio>
            </div>
          )}
        </div>
      )}

      {/* 2. Live Local Radio Streams */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint flex items-center gap-2">
            <Radio className="h-4 w-4 text-brand-strong" />
            <span>Live Radio Stations — {countryName}</span>
          </h3>
          {radioStations.length > 0 && (
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-gilt">
              {radioStations.length} HTTPS streams
            </span>
          )}
        </div>

        {/* Active Live Radio Player Bar */}
        {activeRadio && (
          <div className="panel-raised border-brand p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-strong opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-brand" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink truncate">{activeRadio.name}</p>
                  <p className="font-mono text-[11px] text-ink-faint truncate">
                    LIVE {activeRadio.bitrate ? `• ${activeRadio.bitrate} KBPS` : ''}{' '}
                    {activeRadio.tags.length > 0 ? `• ${activeRadio.tags.join(', ')}` : ''}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveRadio(null);
                  setRadioError(false);
                }}
                className="btn-secondary !min-h-9 !px-3"
              >
                <Square className="h-3 w-3 fill-current" />
                <span>Stop</span>
              </button>
            </div>

            {radioError ? (
              <div className="flex items-center gap-2 rounded-[8px] border border-danger bg-brand-soft px-3 py-2 text-xs text-ink">
                <AlertCircle className="h-4 w-4 text-brand-strong shrink-0" />
                <span>
                  This stream is temporarily unavailable or blocked by the broadcaster. Try another station below.
                </span>
              </div>
            ) : (
              <audio
                key={activeRadio.id}
                controls
                autoPlay
                src={activeRadio.streamUrl}
                onError={() => setRadioError(true)}
                className="w-full h-9"
              />
            )}
          </div>
        )}

        {loadingRadio ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 panel-subtle" />
            ))}
          </div>
        ) : radioStations.length === 0 ? (
          <p className="panel-subtle px-4 py-3 text-xs text-ink-faint">
            No live HTTPS radio streams currently indexed for {countryName} in Radio Browser.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {radioStations.map((station) => {
              const isPlaying = activeRadio?.id === station.id;
              return (
                <div
                  key={station.id}
                  className={`panel-subtle flex items-center justify-between gap-3 p-3.5 transition-colors ${
                    isPlaying ? '!border-brand bg-brand-soft' : 'hover:border-gilt'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-ink truncate" title={station.name}>
                      {station.name}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {station.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-line px-1.5 py-0.5 font-mono text-[9px] uppercase text-ink-faint"
                        >
                          {tag}
                        </span>
                      ))}
                      {station.bitrate > 0 && (
                        <span className="font-mono text-[10px] text-ink-faint">
                          {station.bitrate}k
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setRadioError(false);
                      setActiveRadio(isPlaying ? null : station);
                    }}
                    className={`${
                      isPlaying ? 'btn-secondary' : 'btn-primary'
                    } !min-h-10 !px-3 shrink-0`}
                  >
                    {isPlaying ? (
                      <>
                        <Square className="h-3 w-3 fill-current" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 fill-current" />
                        <span>Live</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Wikimedia Commons Cultural Audio Recordings */}
      <div className="space-y-3 pt-4 border-t border-line">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint flex items-center gap-2">
          <Volume2 className="h-4 w-4 text-gilt" />
          <span>Cultural Audio &amp; Spoken Recordings ({audios.length})</span>
        </h3>

        {loadingAudio ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
            {[1, 2].map((i) => (
              <div key={i} className="h-28 panel-subtle" />
            ))}
          </div>
        ) : audios.length === 0 ? (
          <p className="panel-subtle px-4 py-3 text-xs text-ink-faint">
            No additional audio recordings found on Wikimedia Commons for {countryName}.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {audios.map((clip) => (
              <div
                key={clip.id}
                className="panel-subtle p-4 space-y-2.5 hover:border-gilt/70 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded-[6px] bg-gilt-soft border border-gilt/30 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-gilt">
                        {clip.category}
                      </span>
                      {formatDuration(clip.duration) && (
                        <span className="font-mono text-[10px] text-ink-faint">
                          {formatDuration(clip.duration)}
                        </span>
                      )}
                    </div>
                    <h4
                      className="mt-1 text-sm font-semibold text-ink truncate"
                      title={clip.title}
                    >
                      {clip.title}
                    </h4>
                  </div>

                  <a
                    href={clip.commonsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink-faint hover:text-brand-strong shrink-0"
                    title="View on Wikimedia Commons"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                {clip.description && (
                  <p className="text-xs text-ink-faint line-clamp-2">{clip.description}</p>
                )}

                <audio controls preload="none" className="w-full h-9">
                  <source src={clip.url} type={clip.mime} />
                  Your browser cannot play this audio format.
                </audio>

                <div className="flex items-center justify-between font-mono text-[10px] text-ink-faint">
                  <span className="truncate max-w-[65%]">
                    {clip.artist ? `By ${clip.artist}` : 'Wikimedia Commons'}
                  </span>
                  <span>{clip.license}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
