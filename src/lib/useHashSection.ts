import { useEffect, useRef, type RefObject } from 'react'

/**
 * Links such as `#odenisler` (the cards of the V-6 hero) scroll smoothly to a section of the page.
 * `match` gets the hash without `#` and says whether it belongs to this section. The hash is then cleared,
 * so the same link works again after scrolling back up. The section needs `tabIndex={-1}`.
 */
export function useHashSection(section: RefObject<HTMLElement | null>, match: (id: string) => boolean) {
  const latest = useRef(match)
  latest.current = match

  useEffect(() => {
    const go = () => {
      const id = window.location.hash.slice(1)
      if (!id || !latest.current(id)) return
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      section.current?.focus({ preventScroll: true })
      section.current?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' })
    }
    go()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [section])
}
