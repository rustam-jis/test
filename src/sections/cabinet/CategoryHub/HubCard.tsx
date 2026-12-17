import { useState, type ReactNode } from 'react'
import arrowRight from '../../../assets/icons/arrow-right.svg'
import copyIcon from '../../../assets/cabinet/icons/copy-24.svg'
import { Button } from '../../../components/Button/Button'
import { IllustrationBadge } from '../../../components/IllustrationBadge/IllustrationBadge'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { TextButton } from '../../../components/TextButton/TextButton'
import type { HubFact, HubNotice, HubStatus } from '../../../data/categoryHub'
import type { IllustrationLayer } from '../../../data/home'
import { cx } from '../../../lib/cx'
import s from './HubCard.module.css'

type HubCardProps = {
  category: {
    id: string
    name: string
    subtitle: string
    href: string
    /** The category illustration; the short cards on Ana səhifə go without it. */
    layers?: IllustrationLayer[]
    tint?: string
  }
  children: ReactNode
  /** The category's main action, bottom left; without it "Ətraflı" stays alone on the right. */
  action?: ReactNode
  className?: string
}

/** Large category card: name (with an illustration on Xidmətlər), the category's own content, main action + "Ətraflı". */
export function HubCard({ category, children, action, className }: HubCardProps) {
  const titleId = `kabinet-${category.id}`
  return (
    <article aria-labelledby={titleId} className={cx(s.card, className)}>
      <header className={s.header}>
        {category.layers && <IllustrationBadge layers={category.layers} background={category.tint} className={s.art} />}
        <div className={s.heading}>
          <h3 id={titleId} className={s.title}>
            {category.name}
          </h3>
          <p className={s.subtitle}>{category.subtitle}</p>
        </div>
      </header>
      <div className={s.content}>{children}</div>
      <footer className={s.footer}>
        {action}
        <TextButton href={category.href} iconRight={arrowRight}>
          Ətraflı<span className="visually-hidden">: {category.name}</span>
        </TextButton>
      </footer>
    </article>
  )
}

type HubPanelsProps<T extends { id: string }> = {
  items: T[]
  selected: string
  /** Same prefix as the selector above, so tabs and panels point at each other. */
  idPrefix: string
  children: (item: T) => ReactNode
}

/**
 * One panel per object. They share a grid cell, so the card is always as tall as its tallest panel
 * and the page does not jump when another object is picked.
 */
export function HubPanels<T extends { id: string }>({ items, selected, idPrefix, children }: HubPanelsProps<T>) {
  return (
    <div className={s.panels}>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${idPrefix}-panel-${item.id}`}
          aria-labelledby={`${idPrefix}-tab-${item.id}`}
          className={cx(s.panel, item.id !== selected && s.inactive)}
        >
          {children(item)}
        </div>
      ))}
    </div>
  )
}

/** Something to act on, tinted by severity. */
export function Notice({ tone, text, action }: HubNotice) {
  return (
    <div className={cx(s.notice, s[tone])}>
      <p className={s.noticeText}>{text}</p>
      <Button href={action.href} size="small">
        {action.label}
      </Button>
    </div>
  )
}

/** Grey plate with the state of the selected object. */
export function Plate({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx(s.plate, className)}>{children}</div>
}

/** Plate heading: name, a secondary line and a status lozenge. */
export function PlateTitle({ title, meta, status }: { title: string; meta: string; status: HubStatus }) {
  return (
    <div className={s.plateHead}>
      <div className={s.plateText}>
        <p className={s.plateTitle}>{title}</p>
        <p className={s.plateMeta}>{meta}</p>
      </div>
      <Lozenge type={status.type}>{status.label}</Lozenge>
    </div>
  )
}

/** Label / value pairs, side by side or one per line (`rows`); a value can have a copy button. */
export function Facts({ facts, rows }: { facts: HubFact[]; rows?: boolean }) {
  return (
    <dl className={rows ? s.factRows : s.facts}>
      {facts.map((fact) => (
        <div key={fact.label} className={s.fact}>
          <dt className={s.factLabel}>{fact.label}</dt>
          <dd className={s.factValue}>
            {fact.value}
            {fact.copy && <CopyButton value={fact.value} label={fact.label} />}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Small copy icon next to a value; says "Kopyalandı" for a moment. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      return // clipboard blocked — the value stays selectable
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button type="button" className={s.copy} aria-label={`${label} — kopyala`} onClick={copy}>
      <MaskIcon src={copyIcon} size={16} />
      <span role="status" className={copied ? s.copied : 'visually-hidden'}>
        {copied && 'Kopyalandı'}
      </span>
    </button>
  )
}
