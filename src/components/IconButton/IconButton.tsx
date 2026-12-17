import { cx } from '../../lib/cx'
import { Counter } from '../Counter/Counter'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './IconButton.module.css'

type IconButtonProps = {
  icon: string
  /** Accessible name (the button shows only the icon). */
  label: string
  /** bg=white — on the gray page; bg=gray — inside a white card. */
  bg?: 'white' | 'gray'
  /** medium — 40 (kit icon-button); small — 32, 6px padding (kit icon_big size=32, e.g. carousel arrows). */
  size?: 'medium' | 'small'
  /** Unread count, drawn as a 16px counter on the top-right edge. */
  count?: number
  disabled?: boolean
  href?: string
  onClick?: () => void
  className?: string
}

/** Kit `icon-button` (40, round). Hover = brand tint, as on Home. */
export function IconButton({ icon, label, bg = 'white', size = 'medium', count, disabled, href, onClick, className }: IconButtonProps) {
  const name = count ? `${label} (${count})` : label
  const content = (
    <>
      <MaskIcon src={icon} size={20} />
      {count ? <Counter value={count} size={16} className={s.counter} /> : null}
    </>
  )
  const classes = cx(s.button, bg === 'gray' && s.gray, size === 'small' && s.small, className)
  return href ? (
    <a href={href} aria-label={name} className={classes}>
      {content}
    </a>
  ) : (
    <button type="button" aria-label={name} className={classes} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  )
}
