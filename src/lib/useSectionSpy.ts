import { useCallback, useEffect, useRef, useState } from 'react'

/** A section counts as reached once its top is above this share of the window height. */
const LINE = 0.4
const USER_SCROLL = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const

/**
 * Which section of a long page is being read, and a smooth scroll to any of them.
 * `ids` are element ids in page order. At the very end of the page the last section wins, even if it is short.
 */
export function useSectionSpy(ids: string[]) {
  const [current, setCurrent] = useState(ids[0])
  /** A picked section stays current until the user scrolls on their own. */
  const picked = useRef(false)
  const key = ids.join(' ')

  useEffect(() => {
    const list = key.split(' ')
    const update = () => {
      if (picked.current) return
      const { scrollHeight } = document.documentElement
      const scrolls = scrollHeight > window.innerHeight + 1
      if (scrolls && window.scrollY + window.innerHeight >= scrollHeight - 2) {
        setCurrent(list[list.length - 1])
        return
      }
      const reached = list.filter((id) => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= window.innerHeight * LINE
      })
      setCurrent(reached[reached.length - 1] ?? list[0])
    }
    const release = () => {
      picked.current = false
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    USER_SCROLL.forEach((type) => window.addEventListener(type, release, { passive: true }))
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      USER_SCROLL.forEach((type) => window.removeEventListener(type, release))
    }
  }, [key])

  const goTo = useCallback((id: string, smooth = true) => {
    const section = document.getElementById(id)
    if (!section) return
    picked.current = true
    setCurrent(id)
    const still = !smooth || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    section.scrollIntoView({ behavior: still ? 'instant' : 'smooth', block: 'start' })
  }, [])

  return { current: ids.includes(current) ? current : ids[0], goTo }
}
