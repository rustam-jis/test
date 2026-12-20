import { useEffect, useRef, type MouseEvent } from 'react'
import { cx } from '../../lib/cx'
import s from './Tabs.module.css'

type SectionTabsProps = {
  /** Each id is the id of a section on the page. */
  items: { id: string; label: string }[]
  /** The section being read. */
  current: string
  onSelect: (id: string) => void
  label: string
}

/** Kit `tab` as links to the sections of one long page (white pills on the gray page); see `useSectionSpy`. */
export function SectionTabs({ items, current, onSelect, label }: SectionTabsProps) {
  const row = useRef<HTMLElement>(null)

  // On phones the row scrolls sideways: bring the lit tab into view, without moving the page
  useEffect(() => {
    const nav = row.current
    const tab = nav?.querySelector<HTMLElement>('[aria-current]')
    if (!nav || !tab || nav.scrollWidth <= nav.clientWidth) return
    const left = tab.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft
    nav.scrollTo({ left: left - (nav.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' })
  }, [current])

  const onClick = (e: MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    onSelect(id)
  }

  return (
    <nav ref={row} aria-label={label} className={cx(s.tabs, s.page)}>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          aria-current={item.id === current ? 'location' : undefined}
          className={cx(s.tab, item.id === current && s.active)}
          onClick={(e) => onClick(e, item.id)}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}
