import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import chevronDown from '../../assets/icons/chevron-down.svg'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './Dropdown.module.css'

type DropdownProps<T extends string> = {
  /** Shown before the value ("Kateqoriya: Hamısı") and read out as the field name. */
  label: string
  value: T
  options: { id: T; label: string }[]
  onChange: (value: T) => void
  /** Show only the value; the label is still read out. */
  hideLabel?: boolean
  /** Edge of the pill the list lines up with; `start` turns to `end` by itself when the list would leave the screen. */
  align?: 'start' | 'end'
  /** `card` (default): gray pill inside a white card; `page`: white pill straight on the page background. */
  surface?: 'card' | 'page'
  className?: string
}

/** Filter pill (kit chip look, gray in a white card) that opens a list of options under it. */
export function Dropdown<T extends string>({ label, value, options, onChange, hideLabel, align = 'start', surface = 'card', className }: DropdownProps<T>) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [overflows, setOverflows] = useState(false)
  const id = useId()
  const current = options.find((option) => option.id === value) ?? options[0]

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  useLayoutEffect(() => {
    if (open && list.current) setOverflows(list.current.getBoundingClientRect().right > document.documentElement.clientWidth)
  }, [open])

  const show = () => {
    setOverflows(false)
    setActive(Math.max(0, options.findIndex((option) => option.id === value)))
    setOpen(true)
  }

  const pick = (next: T) => {
    onChange(next)
    setOpen(false)
    button.current?.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault()
      setOpen(false)
      button.current?.focus()
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) return show()
      setActive((i) => (i + (e.key === 'ArrowDown' ? 1 : options.length - 1)) % options.length)
    } else if ((e.key === 'Enter' || e.key === ' ') && open) {
      e.preventDefault()
      pick(options[active].id)
    }
  }

  return (
    <div ref={root} className={cx(s.root, className)} onKeyDown={onKeyDown}>
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        className={cx(s.button, surface === 'page' && s.onPage, open && s.open)}
        onClick={() => (open ? setOpen(false) : show())}
      >
        <span className={hideLabel ? 'visually-hidden' : s.label}>{label}:</span>
        <span className={s.value}>{current.label}</span>
        <MaskIcon src={chevronDown} size={16} className={s.chevron} />
      </button>
      {open && (
        <ul ref={list} id={`${id}-list`} role="listbox" aria-label={label} className={cx(s.list, (align === 'end' || overflows) && s.end)}>
          {options.map((option, i) => (
            <li
              key={option.id}
              id={`${id}-${i}`}
              role="option"
              aria-selected={option.id === value}
              className={cx(s.option, i === active && s.active)}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(option.id)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
