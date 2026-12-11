import React from 'react';

/**
 * Safari OS Fact Tile using semantic tokens (brand, gilt, cobalt, success).
 */
export default function FactCard({ icon: Icon, label, value, subValue, accent = 'gilt' }) {
  const accentStyles = {
    brand: 'bg-brand-soft text-brand-strong border-brand/35',
    gilt: 'bg-gilt-soft text-gilt border-gilt/35',
    cobalt: 'bg-info-soft text-info-strong border-accent/35',
    success: 'bg-success-soft text-success border-success/35',
  };

  return (
    <div className="panel-subtle p-4 transition-colors duration-200 hover:border-gilt/60">
      <div className="flex items-start gap-3">
        {Icon && (
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border ${
              accentStyles[accent] || accentStyles.gilt
            }`}
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">
            {label}
          </p>
          <p className="mt-1 text-base font-semibold text-ink leading-snug break-words">
            {value || <span className="text-ink-faint font-normal italic">Not listed</span>}
          </p>
          {subValue && (
            <p className="mt-0.5 text-xs text-ink-faint truncate" title={subValue}>
              {subValue}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
