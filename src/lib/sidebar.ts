import { useSyncExternalStore } from 'react'

/** The cabinet sidebar can fold to an icon rail; the choice is remembered across pages and visits. */
const STORAGE_KEY = 'mygov-kabinet-sidebar'
const listeners = new Set<() => void>()

function read(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'collapsed'
  } catch {
    return false
  }
}

let collapsed = read()

export function setSidebarCollapsed(value: boolean) {
  collapsed = value
  try {
    localStorage.setItem(STORAGE_KEY, value ? 'collapsed' : 'open')
  } catch {
    /* storage unavailable — the choice lasts for this page only */
  }
  listeners.forEach((notify) => notify())
}

export function useSidebarCollapsed() {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify)
      return () => listeners.delete(notify)
    },
    () => collapsed,
  )
}
