import { useRef, type KeyboardEvent } from 'react'
import { cx } from '../../lib/cx'
import { nextTabIndex } from '../../lib/tabKeys'
import s from './Tabs.module.css'

type TabsProps = {
  items: { id: string; label: string }[]
  value: string
  onChange: (id: string) => void
  label: string
  /** Id of the single panel the tabs switch. */
  panelId: string
  /** `card` (default): inside a white card, 16px inset; `page`: on the gray page — no inset, white pills for the other tabs. */
  surface?: 'card' | 'page'
}

/** Kit `tab` — brand pill on the selected tab; scrolls sideways when the tabs do not fit. */
export function Tabs({ items, value, onChange, label, panelId, surface = 'card' }: TabsProps) {
  const tabs = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (e: KeyboardEvent) => {
    const next = nextTabIndex(
      e,
      items.findIndex((item) => item.id === value),
      items.length,
    )
    if (next < 0) return
    e.preventDefault()
    onChange(items[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} className={cx(s.tabs, surface === 'page' && s.page)} onKeyDown={onKeyDown}>
      {items.map((item, i) => {
        const selected = item.id === value
        return (
          <button
            key={item.id}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${panelId}-${item.id}`}
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            className={cx(s.tab, selected && s.active)}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
