import { useSyncExternalStore } from 'react'
import type { CitizenDocument } from '../data/documents'

/*
 * Contracts signed in this tab, so the Məşğulluq list and the contract page agree.
 * Demo only: replace with the signing service and the cabinet API.
 */

const KEY = 'mygov-imzalanan-muqavileler'
const listeners = new Set<() => void>()

function read(): string {
  try {
    return sessionStorage.getItem(KEY) ?? ''
  } catch {
    return '' // storage blocked — the signature lasts until the page is left
  }
}
let signed = read()

export function signContract(id: string) {
  signed = [...signed.split(',').filter(Boolean), id].join(',')
  try {
    sessionStorage.setItem(KEY, signed)
  } catch {
    // see read()
  }
  listeners.forEach((notify) => notify())
}

export function useContractState({ id, state, status }: CitizenDocument): Pick<CitizenDocument, 'state' | 'status'> {
  const ids = useSyncExternalStore(
    (notify) => {
      listeners.add(notify)
      return () => listeners.delete(notify)
    },
    () => signed,
  )
  return state === 'pending' && ids.split(',').includes(id) ? { state: 'active', status: 'Qüvvədədir' } : { state, status }
}
