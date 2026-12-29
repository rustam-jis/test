import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useHomeState, type HomeState } from './homeState'

/*
 * Every card on Ana səhifə asks its own agency, so each one loads, fails and is retried apart from the others.
 * Demo: timers stand in for the requests. Replace `outcome` and the timer with the cabinet API.
 */

export type CardLoad = {
  status: 'loading' | 'ready' | 'error'
  retry: () => void
  /** Read out by screen readers after "Yenilə"; empty on the first load, when many cards load at once. */
  message: string
}

/** Demo answer times, ms. */
const delays: Record<string, number> = {
  bildirisler: 500,
  muracietler: 800,
  borclar: 1100,
  aile: 700,
  neqliyyat: 1300,
  'emlak-kommunal': 1000,
  mesgulluq: 900,
  gomruk: 1600,
  kommunal: 1200,
  sigortalar: 1400,
  odenisler: 700,
}

/** "Qarışıq" in the state panel: these fail, these keep loading, the rest arrive. */
const mixed: Record<string, 'error' | 'loading'> = { neqliyyat: 'error', gomruk: 'error', borclar: 'loading', mesgulluq: 'loading' }

function outcome(id: string, mode: HomeState['load'], attempt: number): CardLoad['status'] {
  if (mode === 'yuklenir') return 'loading'
  const result = mode === 'xeta' ? 'error' : mode === 'qarisiq' ? (mixed[id] ?? 'ready') : 'ready'
  return result === 'error' && attempt > 0 ? 'ready' : result
}

const messages = { loading: 'Yüklənir', ready: 'Məlumat yükləndi', error: 'Məlumat yüklənmədi' }

export function useCardLoad(id: string): CardLoad {
  const { load: mode } = useHomeState()
  const [request, setRequest] = useState({ mode, attempt: 0 })
  const [answered, setAnswered] = useState<typeof request | null>(null)
  // Another choice in the state panel starts over
  if (request.mode !== mode) setRequest({ mode, attempt: 0 })

  useEffect(() => {
    const timer = window.setTimeout(() => setAnswered(request), delays[id] ?? 1000)
    return () => window.clearTimeout(timer)
  }, [id, request])

  const retry = useCallback(() => setRequest((now) => ({ ...now, attempt: now.attempt + 1 })), [])
  const status = answered === request ? outcome(id, request.mode, request.attempt) : 'loading'
  return { status, retry, message: request.attempt > 0 ? messages[status] : '' }
}

/** The error is shorter than the card it replaces: hold the height of the skeleton, so the page does not jump. */
export function useHeldHeight(status: CardLoad['status']) {
  const card = useRef<HTMLElement>(null)
  const [height, setHeight] = useState<number>()
  useLayoutEffect(() => {
    if (status === 'loading') setHeight(card.current?.offsetHeight)
  }, [status])
  return { ref: card, style: status === 'error' ? { minHeight: height } : undefined }
}
