import { useSyncExternalStore } from 'react'
import { allNotifications } from '../data/notifications'

/*
 * What the citizen read or deleted, kept for the browser session so the sidebar counter,
 * the mobile bell and the Bildirişlər page agree while moving between cabinet pages.
 */
const KEY = 'mygov-notifications'
type State = { read: string[]; deleted: string[] }
const listeners = new Set<() => void>()

function load(): State {
  try {
    const value = JSON.parse(sessionStorage.getItem(KEY) ?? '')
    if (Array.isArray(value.read) && Array.isArray(value.deleted)) return value
  } catch {
    /* nothing stored yet */
  }
  return { read: [], deleted: [] }
}

let state = load()

function save(next: State) {
  state = next
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* storage unavailable — lasts for this page only */
  }
  listeners.forEach((notify) => notify())
}

const subscribe = (onChange: () => void) => {
  listeners.add(onChange)
  return () => {
    listeners.delete(onChange)
  }
}

export function useNotifications() {
  const current = useSyncExternalStore(subscribe, () => state)
  return allNotifications
    .filter((item) => !current.deleted.includes(item.id))
    .map((item) => ({ ...item, unread: Boolean(item.unread) && !current.read.includes(item.id) }))
}

export const useUnreadCount = () => useNotifications().filter((item) => item.unread).length

export const markRead = (ids: string[]) => save({ ...state, read: [...new Set([...state.read, ...ids])] })
export const remove = (ids: string[]) => save({ ...state, deleted: [...new Set([...state.deleted, ...ids])] })
