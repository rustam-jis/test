import { useLayoutEffect, type DependencyList, type RefObject } from 'react'

/** How far (share of the viewport height) a card travels upward while it gathers in. */
const RUN = 0.55
/** Outward spread at the start, relative to the card's distance from the grid centre. */
const SPREAD = 1.1
/** Start offsets: rise, tilt (deg at the grid edge), shrink, fade. */
const RISE = 48
const TILT = 16
const SHRINK = 0.08
const FADE = 0.6

const easeOut = (t: number) => 1 - (1 - t) ** 3

/**
 * Scroll-linked "gather" for a card grid (Home V-5 / V-6): each card starts pushed out
 * towards its side of the screen — the outer columns farther, slightly tilted and faded — and
 * slides into its place as its row scrolls up through the viewport. Off with reduced motion.
 *
 * The grid must be `position: relative` so the cells' offsets are measured against it.
 */
export function useGather(gridRef: RefObject<HTMLElement | null>, enabled: boolean, deps: DependencyList) {
  useLayoutEffect(() => {
    const grid = gridRef.current
    if (!enabled || !grid || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cells = [...grid.children] as HTMLElement[]
    let offsets: { x: number; top: number }[] = []
    let width = 1
    let frame = 0

    const measure = () => {
      width = grid.offsetWidth || 1
      offsets = cells.map((cell) => ({
        x: cell.offsetLeft + cell.offsetWidth / 2 - width / 2,
        top: cell.offsetTop,
      }))
    }

    const update = () => {
      frame = 0
      const viewport = window.innerHeight
      const gridTop = grid.getBoundingClientRect().top
      cells.forEach((cell, i) => {
        const { x, top } = offsets[i]
        const progress = Math.min(Math.max((viewport - (gridTop + top)) / (viewport * RUN), 0), 1)
        const rest = 1 - easeOut(progress)
        if (rest < 0.001) {
          cell.style.transform = ''
          cell.style.opacity = ''
          return
        }
        const tilt = (x / width) * TILT * rest
        cell.style.transform =
          `translate3d(${(x * SPREAD * rest).toFixed(1)}px, ${(RISE * rest).toFixed(1)}px, 0) ` +
          `rotate(${tilt.toFixed(2)}deg) scale(${(1 - SHRINK * rest).toFixed(3)})`
        cell.style.opacity = (1 - FADE * rest).toFixed(3)
      })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const relayout = () => {
      measure()
      update()
    }

    relayout()
    const observer = new ResizeObserver(relayout)
    observer.observe(grid)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      cells.forEach((cell) => {
        cell.style.transform = ''
        cell.style.opacity = ''
      })
    }
    // `deps` are whatever re-renders the cells (the active tab, the card type).
  }, [enabled, ...deps])
}
