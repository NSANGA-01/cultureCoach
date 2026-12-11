import React, { useState, useEffect } from 'react';
import { Camera, BookMarked, ExternalLink, X } from 'lucide-react';

/**
 * Safari OS Cultural Photo Gallery (Wikimedia Commons) + Literature (Open Library).
 */
export default function GalleryBooksSection({
  countryName,
  photos = [],
  books = [],
  loadingPhotos,
  loadingBooks,
}) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    setSelectedPhoto(null);
  }, [countryName]);

  return (
    <div className="space-y-6">
      {/* Cultural Photography Gallery */}
      <section className="panel-solid p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
          <div>
            <span className="eyebrow">Visual Archive • Wikimedia Commons</span>
            <h2 className="mt-1 text-lg font-bold text-ink flex items-center gap-2">
              <Camera className="h-4.5 w-4.5 text-gilt" strokeWidth={1.75} />
              <span>Visual Culture &amp; Landscapes</span>
            </h2>
          </div>
          <span className="self-start sm:self-auto rounded-full border border-line bg-surface-muted px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
            Photography
          </span>
        </div>
        <p className="text-sm text-ink-faint mb-5">
          Architecture, festivals, traditional attire, daily life, and natural scenes across {countryName}.
        </p>

        {loadingPhotos ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-4/3 skeleton-block" />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <p className="panel-subtle p-6 text-center text-sm text-ink-faint">
            No additional gallery photographs loaded for {countryName}.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {photos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                className="group relative aspect-4/3 overflow-hidden rounded-[8px] border border-line bg-surface-muted text-left cursor-pointer hover:border-gilt transition-colors"
              >
                <img
                  src={photo.thumbUrl}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-2.5 pt-8"
                  style={{ background: 'var(--scrim-media)' }}
                >
                  <p className="text-xs font-medium text-white line-clamp-2 leading-snug">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Open Library Books & Further Reading */}
      <section className="panel-solid p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
          <div>
            <span className="eyebrow">Further Reading • Open Library</span>
            <h2 className="mt-1 text-lg font-bold text-ink flex items-center gap-2">
              <BookMarked className="h-4.5 w-4.5 text-brand-strong" strokeWidth={1.75} />
              <span>Books on Culture &amp; History</span>
            </h2>
          </div>
          <span className="self-start sm:self-auto rounded-full border border-line bg-surface-muted px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
            Open Library API
          </span>
        </div>
        <p className="text-sm text-ink-faint mb-5">
          Curated bibliography of literature, folklore, and historical studies about {countryName}.
        </p>

        {loadingBooks ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-28 panel-subtle" />
            ))}
          </div>
        ) : books.length === 0 ? (
          <p className="panel-subtle p-6 text-center text-sm text-ink-faint">
            No matching Open Library titles found for {countryName}.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {books.map((book) => (
              <a
                key={book.id}
                href={book.url}
                target="_blank"
                rel="noreferrer"
                className="panel-subtle group flex gap-3.5 p-3.5 hover:border-gilt transition-colors"
              >
                <div className="h-24 w-16 shrink-0 overflow-hidden rounded-[6px] border border-line bg-chrome flex items-center justify-center">
                  {book.coverUrl ? (
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <BookMarked className="h-5 w-5 text-ink-faint" />
                  )}
                </div>

                <div className="min-w-0 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-ink line-clamp-2 group-hover:text-brand-strong transition-colors">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-xs text-ink-faint truncate">{book.authors}</p>
                  </div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase text-ink-faint">
                    <span>{book.year ? `${book.year}` : 'Open Library'}</span>
                    <ExternalLink className="h-3 w-3 text-gilt" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Opaque Safari OS Photo Lightbox */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-[10px] border border-line chrome-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
              <h3 className="font-bold text-sm sm:text-base text-ink truncate">
                {selectedPhoto.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="btn-ghost !min-h-10 !px-2.5"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={selectedPhoto.fullUrl || selectedPhoto.thumbUrl}
                alt={selectedPhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="px-5 py-3.5 text-xs text-ink-soft border-t border-line flex flex-wrap items-center justify-between gap-3">
              <p className="line-clamp-2 max-w-2xl">
                {selectedPhoto.description || selectedPhoto.title}
              </p>
              <a
                href={selectedPhoto.commonsUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 inline-flex items-center gap-1 font-mono uppercase tracking-[0.06em] font-semibold text-brand-strong underline underline-offset-2 hover:text-ink"
              >
                <span>{selectedPhoto.license} • Commons</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
