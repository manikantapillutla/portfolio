import { useEffect, useMemo, useState } from 'react'

export type SpySection = {
  id: string
  label: string
}

/**
 * Keeps track of which section is currently active in viewport.
 */
export function useScrollSpy(sections: SpySection[]) {
  const ids = useMemo(() => sections.map((s) => s.id), [sections])
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    if (ids.length === 0) return

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches

    // For reduced motion users, avoid jumpy active changes.
    const threshold = reduceMotion ? 0.35 : 0.22

    const io = new IntersectionObserver(
      (entries) => {
        // Pick the most visible intersecting section.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))
        const top = visible[0]
        if (!top) return
        setActiveId((top.target as HTMLElement).id)
      },
      { root: null, rootMargin: '-25% 0px -60% 0px', threshold: [threshold, 0.5, 0.75] },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }

    return () => io.disconnect()
  }, [ids])

  return activeId
}

