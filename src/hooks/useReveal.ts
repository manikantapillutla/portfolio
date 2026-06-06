import { useEffect, useRef } from 'react'

type Options = {
  rootMargin?: string
  threshold?: number | number[]
}

/**
 * Adds `data-visible="true"` on elements with `data-reveal` when they enter viewport.
 * Works without any animation libraries.
 */
export function useReveal(options: Options = {}) {
  const { rootMargin = '0px 0px -10% 0px', threshold = 0.12 } = options
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Mark as revealable (CSS will animate from hidden -> visible)
    el.setAttribute('data-reveal', 'true')

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches

    if (reduceMotion) {
      el.setAttribute('data-visible', 'true')
      return
    }

    // Fallback: if observer isn't available for any reason, never leave content hidden.
    if (typeof IntersectionObserver === 'undefined') {
      el.setAttribute('data-visible', 'true')
      return
    }

    let revealed = false
    const safety = window.setTimeout(() => {
      if (!revealed) el.setAttribute('data-visible', 'true')
    }, 1200)

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealed = true
            window.clearTimeout(safety)
            ;(entry.target as HTMLElement).setAttribute('data-visible', 'true')
            io.unobserve(entry.target)
          }
        }
      },
      { root: null, rootMargin, threshold },
    )

    io.observe(el)
    return () => {
      window.clearTimeout(safety)
      io.disconnect()
    }
  }, [rootMargin, threshold])

  return ref
}

