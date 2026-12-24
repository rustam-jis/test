import type { ReactNode } from 'react'
import { LoadError } from '../../../components/LoadError/LoadError'
import { Bar, SkeletonRows } from '../../../components/Skeleton/Skeleton'
import { cx } from '../../../lib/cx'
import { useHeldHeight, type CardLoad } from '../../../lib/useCardLoad'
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
  /** The card waits for its agency: grey rows while loading, an error with "Yenilə" when it fails. The title always shows. */
  load?: CardLoad
  /** Rows shown while loading. */
  skeletonRows?: number
  /** Full-width card: the error runs in one line. */
  wide?: boolean
}

/** Kabinet white card — p8, r24, a 56px header with a 16px inset and kit list_item rows (mobile: r20, 8px insets, heading-2). */
export function CabinetCard({ id, title, subtitle, badge, action, list = 'list', children, footer, footerFlush, className, framed, load, skeletonRows = 2, wide }: CabinetCardProps) {
  const status = load?.status ?? 'ready'
  const held = useHeldHeight(status)
  // While loading a banner stays (it does not wait for data) and a button is a grey bar; an error takes the whole card
  const shownFooter = status === 'ready' || (status === 'loading' && footerFlush) ? footer : status === 'loading' && footer && <Bar width="100%" height={48} />
  return (
    <section
      {...held}
      aria-labelledby={id}
      aria-busy={status === 'loading' || undefined}
      data-load-card={load && ''}
      tabIndex={load && -1}
      className={cx(s.card, framed && s.framed, status === 'error' && s.failed, className)}
    >
      {load && (
        <p role="status" className="visually-hidden">
          {load.message}
        </p>
      )}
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
          {action && (
            <div className={s.action}>
              {status === 'ready' ? action : <span className={s.actionSlot}>{status === 'loading' && <Bar width={76} height={12} />}</span>}
            </div>
          )}
        </div>
        {status === 'ready' && <ul className={list === 'stack' ? s.stack : s.list}>{children}</ul>}
        {status === 'loading' && (
          <div className={s.list}>
            <SkeletonRows rows={skeletonRows} />
          </div>
        )}
        {status === 'error' && load && (
          <div className={s.error}>
            <LoadError subject={title} onRetry={load.retry} layout={wide ? 'wide' : 'stack'} />
          </div>
        )}
      </div>
      {shownFooter && <div className={footerFlush ? s.footerFlush : s.footer}>{shownFooter}</div>}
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
