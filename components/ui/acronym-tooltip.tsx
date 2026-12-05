"use client";

import { useState } from "react";

interface AcronymTooltipProps {
  term: string;
  expansion: string;
  description?: string;
}

export function AcronymTooltip({
  term,
  expansion,
  description,
}: AcronymTooltipProps) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={`${term}: ${expansion}`}
        className="cursor-help border-b border-dotted border-current font-medium underline-offset-4 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      >
        {term}
      </button>

      {open && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-lg border border-neutral-200 bg-neutral-900 px-3 py-2 text-left text-xs leading-relaxed text-white shadow-lg dark:border-neutral-700"
        >
          <span className="block font-semibold text-white">{expansion}</span>
          {description && (
            <span className="mt-0.5 block text-neutral-300">{description}</span>
          )}
        </span>
      )}
    </span>
  );
}