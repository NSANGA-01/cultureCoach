import React from 'react';

export function FactGridSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-4 w-36 skeleton-block mb-2" />
      <div className="h-6 w-44 skeleton-block mb-5" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="panel-subtle p-4 space-y-2.5">
            <div className="h-3.5 w-24 skeleton-block" />
            <div className="h-5 w-32 skeleton-block" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeritageSectionSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
      {[1, 2, 3].map((n) => (
        <div key={n} className="panel-subtle overflow-hidden">
          <div className="h-44 w-full skeleton-block !rounded-none" />
          <div className="p-4 space-y-2.5">
            <div className="h-4 w-3/4 skeleton-block" />
            <div className="h-3.5 w-full skeleton-block" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CardSectionSkeleton({ rows = 3 }) {
  return (
    <div className="panel-solid p-6 animate-pulse space-y-4">
      <div className="h-3.5 w-32 skeleton-block" />
      <div className="h-5 w-48 skeleton-block" />
      <div className="flex flex-wrap gap-2 pt-2">
        {Array.from({ length: rows * 3 }).map((_, idx) => (
          <div
            key={idx}
            className="h-8 rounded-full skeleton-block"
            style={{ width: `${72 + ((idx * 23) % 56)}px` }}
          />
        ))}
      </div>
    </div>
  );
}
