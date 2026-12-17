import { useEffect, useState, type RefObject } from 'react'

/**
 * True while the element (inside a `position: sticky; top: 0` container) is
 * pinned to the top of the viewport, i.e. the page has scrolled under it.
 */
export function useStuckToTop(ref: RefObject<HTMLElement | null>) {
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (el) setStuck(window.scrollY > 0 && el.getBoundingClientRect().top <= 0)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [ref])

  return stuck
}
