import { useRef, type KeyboardEvent } from 'react'
import { cx } from '../../lib/cx'
import { nextTabIndex } from '../../lib/tabKeys'
import s from './SegmentedControl.module.css'

type Item<T extends string> = {
  id: T
  label: string
  /** Shorter label shown below 768px. */
  mobileLabel?: string
  /** Red dot: something in this tab needs attention. The text is read out by screen readers. */
  alert?: string
}

type SegmentedControlProps<T extends string> = {
  items: Array<Item<T>>
  value: T
  onChange: (value: T) => void
  label: string
  /** Prefix for tab / panel ids (`<prefix>-tab-<id>`, `<prefix>-panel-<id>`). */
  idPrefix: string
  /** `card` — the kit's own look (white selected pill, 52px) for use inside a white card; equal tabs on the full width. */
  variant?: 'page' | 'card'
  className?: string
}

/** Kit `segmented_control`, exposed as an ARIA tablist. */
export function SegmentedControl<T extends string>({
  items,
  value,
  onChange,
  label,
  idPrefix,
  variant = 'page',
  className,
}: SegmentedControlProps<T>) {
  const tabs = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const current = items.findIndex((item) => item.id === value)
    const next = nextTabIndex(e, current, items.length)
    if (next < 0) return
    e.preventDefault()
    onChange(items[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} className={cx(s.root, variant === 'card' && s.card, className)} onKeyDown={onKeyDown}>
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
            id={`${idPrefix}-tab-${item.id}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${item.id}`}
            tabIndex={selected ? 0 : -1}
            className={cx(s.item, selected && s.selected)}
            onClick={() => onChange(item.id)}
          >
            {item.mobileLabel ? (
              <>
                <span className={s.desktopLabel}>{item.label}</span>
                <span className={s.mobileLabel}>{item.mobileLabel}</span>
              </>
            ) : (
              item.label
            )}
            {item.alert && (
              <span className={s.alert}>
                <span className="visually-hidden">, {item.alert}</span>
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
