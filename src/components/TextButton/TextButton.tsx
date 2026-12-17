import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './TextButton.module.css'

type TextButtonProps = {
  href: string
  children: ReactNode
  /** 20px kit icons, painted in the brand text colour. */
  iconLeft?: string
  iconRight?: string
  className?: string
}

/** Kit `regular/transparent` (sentiment=brand, size=medium) — brand text, no fill. */
export function TextButton({ href, children, iconLeft, iconRight, className }: TextButtonProps) {
  return (
    <a href={href} className={cx(s.button, className)}>
      {iconLeft && <MaskIcon src={iconLeft} size={20} />}
      <span>{children}</span>
      {iconRight && <MaskIcon src={iconRight} size={20} />}
    </a>
  )
}
