import { useSyncExternalStore } from 'react'

/*
 * Which variation of the Ana səhifə cards is shown (Figma section 485:7842). Demo only: the state panel
 * (StatePanel) changes it and keeps what differs from the default in the address, so a link opens the same variation.
 */

export type HomeState = {
  /** How the cards load: as usual, stuck loading, all failed, or some of each. */
  load: 'adi' | 'yuklenir' | 'xeta' | 'qarisiq'
  /** Relatives on the Ailə card (the citizen comes on top of them). */
  family: '5' | '1'
  cars: '0' | '1' | '2' | '3' | '4'
  /** The first car is under arrest ("Həbsdədir"). */
  arrest: 'yox' | 'var'
  homes: '0' | '1' | '2' | '3'
  /** Unpaid utility bills. */
  debts: 'var' | 'yox'
  work: 'isleyen' | 'pensiyaci' | '0'
  parcels: '0' | '1' | '2' | '3' | '4'
}

type Setting<K extends keyof HomeState = keyof HomeState> = {
  key: K
  label: string
  /** Name in the address. */
  param: string
  /** Title id of the card it changes. */
  card: string
  options: Array<{ value: HomeState[K]; label: string }>
}

const count = <T extends string>(...values: T[]) => values.map((value) => ({ value, label: value }))

export const homeSettings: Setting[] = [
  {
    key: 'load',
    label: 'Məlumatın yüklənməsi',
    param: 'yuklenme',
    card: 'kabinet-aile',
    options: [
      { value: 'adi', label: 'Adi' },
      { value: 'yuklenir', label: 'Yüklənir' },
      { value: 'xeta', label: 'Xəta' },
      { value: 'qarisiq', label: 'Qarışıq' },
    ],
  },
  {
    key: 'family',
    label: 'Ailə üzvü sayı',
    param: 'aile',
    card: 'kabinet-aile',
    options: count('1', '5'),
  },
  { key: 'cars', label: 'Avtomobil sayı', param: 'avtomobil', card: 'kabinet-neqliyyat', options: count('0', '1', '2', '3', '4') },
  {
    key: 'arrest',
    label: 'Avtomobilə həbs',
    param: 'hebs',
    card: 'kabinet-neqliyyat',
    options: [
      { value: 'yox', label: 'Yoxdur' },
      { value: 'var', label: 'Var' },
    ],
  },
  { key: 'homes', label: 'Əmlak sayı', param: 'emlak', card: 'kabinet-emlak-kommunal', options: count('0', '1', '2', '3') },
  {
    key: 'debts',
    label: 'Kommunal borc',
    param: 'borc',
    card: 'kabinet-kommunal',
    options: [
      { value: 'yox', label: 'Yoxdur' },
      { value: 'var', label: 'Var' },
    ],
  },
  {
    key: 'work',
    label: 'Məşğulluq',
    param: 'mesgulluq',
    card: 'kabinet-mesgulluq',
    options: [
      { value: 'isleyen', label: 'İşləyən' },
      { value: 'pensiyaci', label: 'Pensiyaçı' },
      { value: '0', label: 'İşsiz' },
    ],
  },
  { key: 'parcels', label: 'Bağlama sayı', param: 'baglama', card: 'kabinet-gomruk', options: count('0', '1', '2', '3', '4') },
]

export const defaultHomeState: HomeState = { load: 'adi', family: '5', cars: '2', arrest: 'yox', homes: '2', debts: 'var', work: 'isleyen', parcels: '2' }

function read(): HomeState {
  const params = new URLSearchParams(window.location.search)
  const chosen = homeSettings.flatMap(({ key, param, options }) => {
    const value = params.get(param)
    return options.some((option) => option.value === value) ? [[key, value]] : []
  })
  return { ...defaultHomeState, ...Object.fromEntries(chosen) }
}

let state = read()
const listeners = new Set<() => void>()

export function setHomeState(change: Partial<HomeState>) {
  state = { ...state, ...change }
  const url = new URL(window.location.href)
  for (const { key, param } of homeSettings) {
    if (state[key] === defaultHomeState[key]) url.searchParams.delete(param)
    else url.searchParams.set(param, state[key])
  }
  window.history.replaceState(window.history.state, '', url)
  listeners.forEach((notify) => notify())
}

export function useHomeState() {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify)
      return () => listeners.delete(notify)
    },
    () => state,
  )
}
