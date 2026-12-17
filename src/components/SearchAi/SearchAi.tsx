import { useEffect, useId, useMemo, useRef, useState, type FocusEvent, type FormEvent, type KeyboardEvent } from 'react'
import searchIcon from '../../assets/icons/search.svg'
import micIcon from '../../assets/icons/mic.svg'
import closeIcon from '../../assets/icons/close.svg'
import { answerFor, defaultRecentSearches, popularSearches, searchCatalog } from '../../data/search'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import { FocusView, ResultView, TypingView } from './SearchPanel'
import s from './SearchAi.module.css'

/** With `href` the chip is a link; without it the chip fills the search field. */
export type SearchChip = {
  label: string
  icon?: string
  /** Icon colour, a CSS value. */
  color?: string
  href?: string
  /** Brand-coloured label, for the chip that leads to everything. */
  brand?: boolean
}

type SearchAiProps = {
  chips?: Array<string | SearchChip>
  /** `page` (default): centred, 792 wide; `cabinet`: fills its column, chips start on the left. */
  layout?: 'page' | 'cabinet'
  placeholder?: string
  onSearch?: (query: string) => void
}

type Mode = 'closed' | 'focus' | 'typing' | 'result'

const RECENT_KEY = 'mygov-recent-searches'
const RECENT_MAX = 3

function loadRecent(): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem(RECENT_KEY) ?? 'null')
    if (Array.isArray(stored)) return stored.filter((x): x is string => typeof x === 'string').slice(0, RECENT_MAX)
  } catch {
    /* storage unavailable or corrupt — fall back to the defaults */
  }
  return defaultRecentSearches
}

function saveRecent(items: string[]) {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(items))
  } catch {
    /* storage unavailable (private mode) */
  }
}

const same = (a: string, b: string) => a.toLocaleLowerCase('az') === b.toLocaleLowerCase('az')

/**
 * Kit `search / ai`: default (chips below) · focus (recent + popular) ·
 * typing (ask AI + matching services / agencies) · result (AI answer).
 * Desktop 792 (or the full column in the cabinet) / mobile 358. ↑/↓ move through the panel, Esc closes it.
 */
export function SearchAi({ chips = [], layout = 'page', placeholder = 'Xidmət, sənəd axtar...', onSearch }: SearchAiProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [asked, setAsked] = useState<string | null>(null)
  const [recent, setRecent] = useState(loadRecent)
  const rootRef = useRef<HTMLFormElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelId = useId()

  const trimmed = query.trim()
  const mode: Mode = !open ? 'closed' : asked !== null && asked === trimmed ? 'result' : trimmed ? 'typing' : 'focus'
  const results = useMemo(() => searchCatalog(trimmed), [trimmed])
  const answer = useMemo(() => (asked ? answerFor(asked, searchCatalog(asked)) : null), [asked])

  // Close on a pointer press outside the search.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const updateRecent = (next: string[]) => {
    setRecent(next)
    saveRecent(next)
  }

  const ask = (value = trimmed) => {
    const q = value.trim()
    if (!q) return
    setQuery(q)
    setAsked(q)
    setOpen(true)
    updateRecent([q, ...recent.filter((r) => !same(r, q))].slice(0, RECENT_MAX))
    onSearch?.(q)
    inputRef.current?.focus()
  }

  const pick = (value: string) => {
    setQuery(value)
    setAsked(null)
    setOpen(true)
    inputRef.current?.focus()
  }

  const clear = () => {
    setQuery('')
    setAsked(null)
    inputRef.current?.focus()
  }

  const removeRecent = (value: string) => {
    updateRecent(recent.filter((r) => r !== value))
    inputRef.current?.focus()
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    ask()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault() // also stops the native search input from clearing itself
      setOpen(false)
      inputRef.current?.focus()
      return
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    if (!open) {
      if (e.target === inputRef.current && e.key === 'ArrowDown') {
        e.preventDefault()
        setOpen(true)
      }
      return
    }
    const items = Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[data-nav]') ?? [])
    if (items.length === 0) return
    const index = items.indexOf(document.activeElement as HTMLElement)
    const onInput = document.activeElement === inputRef.current
    if (!onInput && index < 0) return
    e.preventDefault()
    if (e.key === 'ArrowDown') {
      ;(onInput ? items[0] : items[Math.min(index + 1, items.length - 1)]).focus()
    } else if (!onInput) {
      ;(index === 0 ? inputRef.current : items[index - 1])?.focus()
    }
  }

  // Close when focus moves to something outside the search (e.g. Tab past the panel).
  const onBlur = (e: FocusEvent<HTMLFormElement>) => {
    const next = e.relatedTarget as Node | null
    if (next && !rootRef.current?.contains(next)) setOpen(false)
  }

  const announcement =
    mode === 'typing' ? `${results.total} nəticə` : mode === 'result' ? 'Süni intellekt cavabı göstərilir' : ''

  return (
    <form ref={rootRef} role="search" className={cx(s.root, layout === 'cabinet' && s.cabinet)} data-state={mode} onSubmit={submit} onKeyDown={onKeyDown} onBlur={onBlur}>
      <div className={s.combo}>
        <div className={s.fieldWrap}>
          <span aria-hidden="true" className={s.glowColor} />
          <span aria-hidden="true" className={s.glowWhite} />
          <div className={s.field}>
            <MaskIcon src={searchIcon} size={24} className={s.searchIcon} />
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls={panelId}
              aria-autocomplete="list"
              autoComplete="off"
              enterKeyHint="search"
              className={s.input}
              placeholder={placeholder}
              aria-label="Xidmət və ya sənəd axtar"
              value={query}
              onFocus={() => setOpen(true)}
              onClick={() => setOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value)
                setOpen(true)
              }}
            />
            {trimmed && (
              <button type="button" className={s.clear} aria-label="Sorğunu təmizlə" onClick={clear}>
                <MaskIcon src={closeIcon} size={20} />
              </button>
            )}
            <button type="button" className={s.mic} aria-label="Səslə axtar">
              <MaskIcon src={micIcon} size={20} />
            </button>
          </div>
        </div>

        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label="Axtarış təklifləri"
          tabIndex={-1}
          className={s.panel}
          hidden={mode === 'closed'}
        >
          {mode === 'focus' && (
            <FocusView recent={recent} popular={popularSearches} onPick={pick} onRemove={removeRecent} />
          )}
          {mode === 'typing' && <TypingView query={trimmed} results={results} onAsk={() => ask()} />}
          {mode === 'result' && answer && asked && <ResultView key={asked} answer={answer} total={results.total} />}
        </div>
      </div>

      {chips.length > 0 && (
        <ul className={s.chips} aria-label="Populyar axtarışlar">
          {chips.map((chip) => {
            const { label, icon, color, href, brand }: SearchChip = typeof chip === 'string' ? { label: chip } : chip
            const content = (
              <>
                {icon && (
                  <span className={s.chipIcon} style={{ color }}>
                    <MaskIcon src={icon} size={16} />
                  </span>
                )}
                {label}
              </>
            )
            return (
              <li key={label}>
                {href ? (
                  <a href={href} className={cx(s.chip, brand && s.chipBrand)}>
                    {content}
                  </a>
                ) : (
                  <button type="button" className={s.chip} onClick={() => pick(label)}>
                    {content}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      )}

      <p className="visually-hidden" aria-live="polite">
        {announcement}
      </p>
    </form>
  )
}
