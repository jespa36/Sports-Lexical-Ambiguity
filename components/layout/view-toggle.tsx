'use client'

import { useViewMode, type ViewMode } from '@/lib/view-mode'

const OPTIONS: { value: ViewMode; label: string }[] = [
  { value: 'casual', label: 'Casual' },
  { value: 'linguistic', label: 'Linguistic' },
]

/* Two-button switch. Same look as the community filter so it feels like part of the toolbar. */
export function ViewToggle() {
  const { mode, setMode } = useViewMode()

  return (
    <div>
      <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500">
        View
      </p>
      <div role="radiogroup" aria-label="Explanation style" className="flex">
        {OPTIONS.map((option) => {
          const active = mode === option.value
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setMode(option.value)}
              className={`-ml-px border px-3 py-1.5 text-sm font-medium transition first:ml-0 ${
                active
                  ? 'z-10 border-[#0E1E5B] bg-[#0E1E5B] text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
