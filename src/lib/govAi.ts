import { useSyncExternalStore } from 'react'
import { govAiHref, questions, replyTo, sampleChats, type ChatGroup, type ChatSummary, type QuestionId, type StoredChat } from '../data/govAi'

/*
 * GovAI chats, kept for the browser session: the citizen's own chats, and what was renamed,
 * continued or deleted among the sample ones. Replace with the assistant's API.
 */
const KEY = 'mygov-govai'
const QUESTION_KEY = 'mygov-govai-sual'

type State = { chats: StoredChat[]; deleted: string[] }
const listeners = new Set<() => void>()

function load(): State {
  try {
    const value = JSON.parse(sessionStorage.getItem(KEY) ?? '')
    if (Array.isArray(value.chats) && Array.isArray(value.deleted)) return value
  } catch {
    /* nothing stored yet */
  }
  return { chats: [], deleted: [] }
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

/** Own chats first, then the sample ones; a stored chat stands in for the sample it came from. */
function all({ chats, deleted }: State): StoredChat[] {
  const isSample = (id: string) => sampleChats.some((sample) => sample.id === id)
  const own = chats.filter((chat) => !isSample(chat.id))
  const samples = sampleChats.map((sample) => chats.find((chat) => chat.id === sample.id) ?? sample)
  return [...own, ...samples].filter((chat) => !deleted.includes(chat.id))
}

export const useChats = () => all(useSyncExternalStore(subscribe, () => state))
export const findChat = (id: string | null) => all(state).find((chat) => chat.id === id)

const put = (chat: StoredChat) => save({ ...state, chats: [chat, ...state.chats.filter(({ id }) => id !== chat.id)] })

export const renameChat = (chat: StoredChat, title: string) => {
  // In its place, so the row does not jump
  const chats = state.chats.some(({ id }) => id === chat.id) ? state.chats : [...state.chats, chat]
  save({ ...state, chats: chats.map((item) => (item.id === chat.id ? { ...item, title } : item)) })
}
export const deleteChat = (id: string) => save({ chats: state.chats.filter((chat) => chat.id !== id), deleted: [...state.deleted, id] })

/** Adds the question and its answer to the chat, or starts one. The first question names the chat; later ones change its note and status. */
export function send(chat: StoredChat | undefined, question: string): StoredChat {
  const { message, summary } = replyTo(question)
  const base = chat ?? { ...summary, id: Date.now().toString(36), group: 'Bu gün' as ChatGroup, time: new Date().toTimeString().slice(0, 5), messages: [] }
  return update(base, { note: summary.note, status: summary.status ?? base.status }, [...base.messages, { from: 'user', text: question }, message])
}

export function update(chat: StoredChat, summary: Partial<ChatSummary>, messages: StoredChat['messages']): StoredChat {
  const next = { ...chat, ...summary, messages }
  put(next)
  return next
}

/** Opens a new chat with this question. The words travel in the session, not in the address. */
export function askGovAi(question: string) {
  try {
    sessionStorage.setItem(QUESTION_KEY, question)
  } catch {
    /* storage unavailable — the chat opens empty */
  }
  window.location.assign(govAiHref)
}

/**
 * The chat the address asks for: `?sohbet=<id>` — a stored one, `?sual=<id>` or `askGovAi` — a new one.
 * The address then names the chat, so a reload shows it again instead of asking twice.
 */
export function openChat(): { chat?: StoredChat; fresh: boolean } {
  const params = new URLSearchParams(window.location.search)
  const chat = findChat(params.get('sohbet'))
  if (chat) return { chat, fresh: false }
  const id = params.get('sual')
  let question = id && id in questions ? questions[id as QuestionId] : null
  try {
    question ??= sessionStorage.getItem(QUESTION_KEY)
    sessionStorage.removeItem(QUESTION_KEY)
  } catch {
    /* storage unavailable */
  }
  if (!question) return { fresh: false }
  const started = send(undefined, question)
  showInAddress(started.id)
  return { chat: started, fresh: true }
}

export const showInAddress = (id: string) => window.history.replaceState(null, '', `${window.location.pathname}?sohbet=${id}`)
