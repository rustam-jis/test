import { useSyncExternalStore } from 'react'
import { bankCards, payments, templates, type BankCard, type Payment, type Template } from '../data/cabinetPayments'

/*
 * What the citizen did on the payment pages: paid, added a card. Demo: kept in this tab only (sessionStorage),
 * so the pages agree with each other; replace with the cabinet API. Card numbers never get here, only the last four digits.
 * `?veziyyet=bos` shows a citizen who has not paid anything and has no cards.
 */

type Store = { payments: Payment[]; cards: BankCard[]; /** Ids of the templates whose debt is paid. */ paid: string[] }

const KEY = 'mygov-odenisler'
const nothing: Store = { payments: [], cards: [], paid: [] }

function read(): Store {
  try {
    return { ...nothing, ...JSON.parse(sessionStorage.getItem(KEY) ?? '{}') }
  } catch {
    return nothing
  }
}

let store = read()
const listeners = new Set<() => void>()

function save(change: Partial<Store>) {
  store = { ...store, ...change }
  try {
    sessionStorage.setItem(KEY, JSON.stringify(store))
  } catch {
    // Private mode: the change lives until the page is left
  }
  listeners.forEach((notify) => notify())
}

export const addCard = (card: BankCard) => save({ cards: [...store.cards, card] })

export const addPayment = (payment: Payment, template?: Template) =>
  save({ payments: [payment, ...store.payments], paid: template ? [...store.paid, template.id] : store.paid })

const empty = new URLSearchParams(window.location.search).get('veziyyet') === 'bos'

/** Keeps the empty demo on while going from page to page. */
export const demoQuery = empty ? '?veziyyet=bos' : ''

export function usePayments() {
  const { payments: made, cards: added, paid } = useSyncExternalStore(
    (notify) => {
      listeners.add(notify)
      return () => listeners.delete(notify)
    },
    () => store,
  )
  return {
    payments: empty ? made : [...made, ...payments],
    cards: empty ? added : [...bankCards, ...added],
    addedCards: added,
    templates: templates.map((item) => (paid.includes(item.id) ? { ...item, debt: undefined } : item)),
    hasMainCard: !empty,
  }
}

const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr']
const two = (n: number) => String(n).padStart(2, '0')

export const formatDay = (date: Date) => `${two(date.getDate())} ${months[date.getMonth()]} ${date.getFullYear()}`
export const formatTime = (date: Date) => `${two(date.getHours())}:${two(date.getMinutes())}`
