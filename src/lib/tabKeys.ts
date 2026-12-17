import type { KeyboardEvent } from 'react'

/** Roving-tabindex keys of an ARIA tablist: arrows wrap around, Home / End jump to the edges. Returns the new index, or −1. */
export function nextTabIndex(event: KeyboardEvent, current: number, count: number): number {
  const last = count - 1
  switch (event.key) {
    case 'ArrowRight':
      return current === last ? 0 : current + 1
    case 'ArrowLeft':
      return current === 0 ? last : current - 1
    case 'Home':
      return 0
    case 'End':
      return last
    default:
      return -1
  }
}
