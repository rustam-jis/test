import type { ReactNode } from 'react'
import chevronDown from '../../assets/icons/chevron-down.svg'
import chevronRight from '../../assets/icons/chevron-right.svg'
import { cx } from '../../lib/cx'
import { IconBig } from '../IconBig/IconBig'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './ListItem.module.css'

type ListItemProps = {
  /** A link row; leave it out and give `onClick` for a row that opens something on the page. */
  href?: string
  onClick?: () => void
  /** Kit `.list_item_leading` type=icon-big, size=medium. */
  icon?: string
  /** Any other kit leading (avatar, bank-card) in place of `icon`. */
  leading?: ReactNode
  title: string
  /** Something to press next to the title (a copy button). The row link then covers the row from the title, so the two never nest. */
  titleAfter?: ReactNode
  subtitle?: string
  /** Kit `.list_item_trailing` · lozenge + chevron. On phones it moves under the text. */
  status?: ReactNode
  /** A button of its own in a row that is a link ("Ödə"); the two never nest. On phones it moves under the text, like `status`. */
  action?: ReactNode
  /** Kit `.list_item_trailing` · counter before the chevron. */
  counter?: ReactNode
  /** Kit `.list_item_trailing` · text (an amount, a value), kept on the right on phones too. */
  value?: ReactNode
  /** `false` — no chevron (a plain value row). */
  chevron?: boolean
  /** The row is a button that opens `panel` right under itself (chevron down, turns when open). */
  expandable?: { panelId: string; open: boolean; onToggle: () => void; panel: ReactNode }
  /** More about the one object, under the row and outside its link (facts, a short service list). */
  details?: ReactNode
}

/** Kit `list_item` (leading + center + trailing, 72 high) as a link or a button. Put it in a `ListItems` list. */
export function ListItem({ href, onClick, icon, leading, title, titleAfter, subtitle, status, action, counter, value, chevron = true, expandable, details }: ListItemProps) {
  const stretched = Boolean((titleAfter || action) && href)
  const parts = (
    <>
      {icon ? <IconBig src={icon} /> : leading}
      <span className={s.content}>
        <span className={s.center}>
          {titleAfter || stretched ? (
            <span className={s.titleLine}>
              {stretched ? (
                <a href={href} className={cx(s.title, s.stretchedLink)}>
                  {title}
                </a>
              ) : (
                <span className={s.title}>{title}</span>
              )}
              {titleAfter && <span className={s.titleAfter}>{titleAfter}</span>}
            </span>
          ) : (
            <span className={s.title}>{title}</span>
          )}
          {subtitle && <span className={s.subtitle}>{subtitle}</span>}
        </span>
        {status}
        {action && <span className={s.titleAfter}>{action}</span>}
      </span>
      {value !== undefined && <span className={s.value}>{value}</span>}
      {counter}
      {expandable ? (
        <MaskIcon src={chevronDown} size={20} className={cx(s.chevron, s.toggle, expandable.open && s.toggleOpen)} />
      ) : (
        chevron && <MaskIcon src={chevronRight} size={20} className={s.chevron} />
      )}
    </>
  )
  if (expandable) {
    const { panelId, open, onToggle, panel } = expandable
    return (
      <li className={s.item}>
        <button type="button" aria-expanded={open} aria-controls={panelId} className={cx(s.parts, s.link, s.button)} onClick={onToggle}>
          {parts}
        </button>
        <div id={panelId} hidden={!open}>
          {panel}
        </div>
      </li>
    )
  }
  if (stretched) {
    return (
      <li className={cx(s.item, s.stretched)}>
        <div className={cx(s.parts, s.link)}>{parts}</div>
        {details && <div className={s.details}>{details}</div>}
      </li>
    )
  }
  return (
    <li className={s.item}>
      {href ? (
        <a href={href} className={cx(s.parts, s.link)}>
          {parts}
        </a>
      ) : onClick ? (
        <button type="button" className={cx(s.parts, s.link, s.button)} onClick={onClick}>
          {parts}
        </button>
      ) : (
        <div className={s.parts}>{parts}</div>
      )}
      {details && <div className={s.details}>{details}</div>}
    </li>
  )
}

/** Rows with the kit divider (0.5px) between them; `columns` puts them two in a row (one on phones); `grid` — short cells two in a row on every screen, divided by hairlines; `framed` boxes them in a 0.5px r16 frame. */
export function ListItems({ children, label, columns, grid, framed }: { children: ReactNode; label?: string; columns?: boolean; grid?: boolean; framed?: boolean }) {
  return (
    <ul className={cx(s.list, columns && s.columns, grid && s.grid, framed && s.framed)} aria-label={label}>
      {children}
    </ul>
  )
}

export type ListField = { label: string; value: string; /** The value in red: a debt. */ negative?: boolean; /** Takes the whole row: a long value, or one that starts a new pair. */ wide?: boolean; /** A 40px icon button on the right of the cell. */ action?: ReactNode }

/** Kit `list_item` with combination=subtitle + title and no leading: label above its value, two columns. `compact` — the kit's compact=yes, bold=yes: 64 high cells, two in a row on phones too. */
export function ListFields({ fields, compact, className }: { fields: ListField[]; compact?: boolean; className?: string }) {
  return (
    <dl className={cx(s.fields, compact && s.compact, className)}>
      {fields.map((field) => (
        <div key={field.label} className={cx(s.field, field.wide && s.wideField, field.action !== undefined && s.withAction)}>
          <dt className={s.subtitle}>{field.label}</dt>
          <dd className={cx(s.value, field.negative && s.negative)}>{field.value}</dd>
          {field.action !== undefined && <dd className={s.fieldAction}>{field.action}</dd>}
        </div>
      ))}
    </dl>
  )
}
