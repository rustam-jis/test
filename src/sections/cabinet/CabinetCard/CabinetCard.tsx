import type { ReactNode } from 'react'
import { cx } from '../../../lib/cx'
import s from './CabinetCard.module.css'

type CabinetCardProps = {
  id: string
  title: string
  /** Caption-1 line under the title. */
  subtitle?: string
  /** Shown right after the title, e.g. a lozenge with a count. */
  badge?: ReactNode
  /** Header action (kit regular/transparent), right-aligned. */
  action?: ReactNode
  /** `list` (default): kit list_item rows (72); `stack`: title-only kit rows (56). Both with the 0.5px divider. */
  list?: 'list' | 'stack'
  children: ReactNode
  /** Pushed to the bottom of the card. */
  footer?: ReactNode
  /** The footer is a banner that runs edge to edge (no 16px inset). */
  footerFlush?: boolean
  className?: string
  /** Figma 391:6023: card p0, başlıq p24/20, rows in a 0.5px frame 16 from the card edge. */
  framed?: boolean
}

/** Kabinet white card — p8, r24, a 56px header with a 16px inset and kit list_item rows (mobile: r20, 8px insets, heading-2). */
export function CabinetCard({ id, title, subtitle, badge, action, list = 'list', children, footer, footerFlush, className, framed }: CabinetCardProps) {
  return (
    <section aria-labelledby={id} className={cx(s.card, framed && s.framed, className)}>
      <div className={s.body}>
        <div className={s.header}>
          <div className={s.heading}>
            <div className={s.titleRow}>
              <h2 id={id} className={s.title}>
                {title}
              </h2>
              {badge}
            </div>
            {subtitle && <p className={s.subtitle}>{subtitle}</p>}
          </div>
          {action && <div className={s.action}>{action}</div>}
        </div>
        <ul className={list === 'stack' ? s.stack : s.list}>{children}</ul>
      </div>
      {footer && <div className={footerFlush ? s.footerFlush : s.footer}>{footer}</div>}
    </section>
  )
}

type CardRowProps = {
  /** The whole row is a link; leave it out when the row holds its own button. */
  href?: string
  leading?: ReactNode
  title: string
  meta?: string
  trailing?: ReactNode
  /** `item` (default): Body/body-2-bold title, Caption/caption-1 meta; `message` (notifications): Body/body-3 meta, 2 below the title. */
  variant?: 'item' | 'message'
  /** The row is a button that opens `panel` right under itself. */
  expandable?: { panelId: string; open: boolean; onToggle: () => void; panel: ReactNode }
}

export function CardRow({ href, leading, title, meta, trailing, variant = 'item', expandable }: CardRowProps) {
  const content = (
    <>
      {leading}
      <span className={cx(s.text, variant === 'message' && s.messageText)}>
        <span className={s.rowTitle}>{title}</span>
        {meta && <span className={cx(s.meta, variant === 'message' && s.messageMeta)}>{meta}</span>}
      </span>
      {trailing}
    </>
  )
  if (expandable) {
    const { panelId, open, onToggle, panel } = expandable
    return (
      <li>
        <button type="button" aria-expanded={open} aria-controls={panelId} className={cx(s.row, s.link)} onClick={onToggle}>
          {content}
        </button>
        <div id={panelId} hidden={!open}>
          {panel}
        </div>
      </li>
    )
  }
  return (
    <li>
      {href ? (
        <a href={href} className={cx(s.row, s.link)}>
          {content}
        </a>
      ) : (
        <div className={s.row}>{content}</div>
      )}
    </li>
  )
}
