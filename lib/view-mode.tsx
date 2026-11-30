'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

/*
 * One shared "Casual vs Linguistic" setting for the whole site.
 * Casual is the default. Pages read it with useViewMode() and use pick(casual, linguistic).
 */
export type ViewMode = 'casual' | 'linguistic'

const STORAGE_KEY = 'sla-view-mode'

type ViewModeValue = {
  mode: ViewMode
  isLinguistic: boolean
  setMode: (next: ViewMode) => void
  /** Returns the casual value or the linguistic value depending on the current view. */
  pick: <T>(casual: T, linguistic: T) => T
}

const ViewModeContext = createContext<ViewModeValue>({
  mode: 'casual',
  isLinguistic: false,
  setMode: () => {},
  pick: (casual) => casual,
})

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ViewMode>('casual')

  // Restore the saved choice after the first render so the exported HTML always matches.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'casual' || saved === 'linguistic') setModeState(saved)
    } catch {
      // Storage can be blocked (private window). The toggle still works for this visit.
    }
  }, [])

  function setMode(next: ViewMode) {
    setModeState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore: the choice just won't be remembered.
    }
  }

  function pick<T>(casual: T, linguistic: T): T {
    return mode === 'linguistic' ? linguistic : casual
  }

  return (
    <ViewModeContext.Provider value={{ mode, isLinguistic: mode === 'linguistic', setMode, pick }}>
      {children}
    </ViewModeContext.Provider>
  )
}

export function useViewMode() {
  return useContext(ViewModeContext)
}

/* Inline text that follows the toggle. Works inside server components, where hooks cannot be used. */
export function ViewText({ casual, linguistic }: { casual: ReactNode; linguistic: ReactNode }) {
  const { pick } = useViewMode()
  return <>{pick(casual, linguistic)}</>
}
