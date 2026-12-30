import React from 'react';

export function BrandMark({
  inverted = false,
  size = 'md',
}: {
  inverted?: boolean;
  size?: 'sm' | 'md';
}) {
  const barColor = inverted ? 'bg-[var(--paper)]' : 'bg-[var(--ink)]';
  const textColor = inverted ? 'text-[var(--paper)]' : 'text-[var(--ink)]';
  const h = size === 'sm' ? 'h-4' : 'h-5';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className={`inline-flex items-end gap-[3px] ${h}`} aria-hidden="true">
        <span className={`w-[4px] h-[45%] rounded-[1.5px] ${barColor}`} />
        <span className={`w-[4px] h-[72%] rounded-[1.5px] ${barColor}`} />
        <span className={`w-[4px] h-full rounded-[1.5px] bg-[var(--brass)]`} />
      </span>
      <span className={`font-semibold tracking-[-0.02em] text-[17px] ${textColor}`}>
        SaaSFlow
      </span>
    </span>
  );
}
