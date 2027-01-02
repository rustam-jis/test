import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import closeIcon from '../../assets/icons/close.svg'
import searchIcon from '../../assets/icons/search.svg'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import field from '../TextField/TextField.module.css'
import s from './SearchSelect.module.css'

export type SearchOption = { label: string; /** Other names it is looked up by: "İngiltərə" for Böyük Britaniya. */ also?: string }

type SearchSelectProps = {
  label: string
  placeholder?: string
  options: SearchOption[]
  /** The chosen label, or '' while nothing is chosen. */
  value: string
  onChange: (value: string) => void
  /** Under "Nəticə tapılmadı": what to do instead. */
  emptyNote?: string
}

const plain: Record<string, string> = { ə: 'e', ı: 'i', ö: 'o', ü: 'u', ç: 'c', ş: 's', ğ: 'g' }
/** "Türkiyə", "TURKIYE" and "turkiye" are the same word. */
const fold = (text: string) =>
  text
    .trim()
    .toLocaleLowerCase('az')
    .replace(/[əıöüçşğ]/g, (letter) => plain[letter])

/** Options with a word that starts with the query. */
function find(options: SearchOption[], query: string) {
  const q = fold(query)
  return q ? options.filter(({ label, also = '' }) => ` ${fold(`${label} ${also}`)}`.includes(` ${q}`)) : options
}

/** Kit `input` that looks an option up in a long list. Only an option from the list becomes the value. */
export function SearchSelect({ label, placeholder, options, value, onChange, emptyNote }: SearchSelectProps) {
  const id = useId()
  const [text, setText] = useState(value)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [unknown, setUnknown] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  // With an option chosen the whole list opens again, not that option alone
  const found = value ? options : find(options, text)

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const show = () => {
    if (open) return
    setActive(Math.max(0, found.findIndex((option) => option.label === value)))
    setOpen(true)
  }

  const type = (next: string) => {
    setText(next)
    setUnknown(false)
    setActive(0)
    setOpen(true)
    if (value) onChange('')
  }

  const pick = (option: SearchOption) => {
    setText(option.label)
    setUnknown(false)
    setOpen(false)
    onChange(option.label)
  }

  const leave = () => {
    setOpen(false)
    if (value) return
    const exact = options.find((option) => fold(option.label) === fold(text))
    if (exact) pick(exact)
    else setUnknown(text.trim() !== '')
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) show()
      else if (found.length) setActive((active + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % found.length)
    } else if (e.key === 'Enter' && open) {
      e.preventDefault()
      if (found[active]) pick(found[active])
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div className={cx(field.wrap, s.root)}>
      <div className={cx(field.field, s.field, unknown && field.invalid)} onClick={() => input.current?.focus()}>
        <label htmlFor={id} className={field.label}>
          {label}
        </label>
        <input
          ref={input}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={open && found[active] ? `${id}-${active}` : undefined}
          aria-invalid={unknown || undefined}
          aria-describedby={unknown ? `${id}-error` : undefined}
          autoComplete="off"
          spellCheck={false}
          className={field.input}
          placeholder={placeholder}
          value={text}
          onFocus={show}
          onClick={show}
          onBlur={leave}
          onChange={(e) => type(e.target.value)}
          onKeyDown={onKeyDown}
        />
        {text ? (
          // Out of the Tab order: by keyboard the text is simply deleted
          <button type="button" tabIndex={-1} aria-label="Təmizlə" className={s.clear} onMouseDown={(e) => e.preventDefault()} onClick={() => type('')}>
            <MaskIcon src={closeIcon} size={20} />
          </button>
        ) : (
          <MaskIcon src={searchIcon} size={20} className={s.icon} />
        )}
      </div>
      {open && (
        // The field keeps the focus while the list is pressed or scrolled
        <div className={s.panel} onMouseDown={(e) => e.preventDefault()}>
          <ul ref={list} id={`${id}-list`} role="listbox" aria-label={label} className={s.list}>
            {found.map((option, i) => (
              <li
                key={option.label}
                id={`${id}-${i}`}
                role="option"
                aria-selected={option.label === value}
                className={cx(s.option, i === active && s.active)}
                onMouseMove={() => setActive(i)}
                onClick={() => pick(option)}
              >
                {option.label}
              </li>
            ))}
          </ul>
          {found.length === 0 && (
            <div className={s.empty}>
              <p className={s.emptyTitle}>Nəticə tapılmadı</p>
              {emptyNote && <p>{emptyNote}</p>}
            </div>
          )}
        </div>
      )}
      <p role="status" className="visually-hidden">
        {open && text && !value ? `${found.length} nəticə` : ''}
      </p>
      {unknown && (
        <p id={`${id}-error`} role="alert" className={field.error}>
          Siyahıdan birini seçin.
        </p>
      )}
    </div>
  )
}
