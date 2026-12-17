import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './Button.module.css'

type ButtonProps = {
  href: string
  children: ReactNode
  /** Kit icon, painted in the label colour. */
  iconLeft?: string
  iconRight?: string
  /** Kit `size`: large (48 tall), medium (default, 20px icons) or small (16px icons). */
  size?: 'large' | 'medium' | 'small'
  /** Kit `regular/primary` (default) or `regular/secondary` — both sentiment=brand; `contrast` — regular/primary on a coloured banner (white fill, dark text); `black` — surface/black fill on a coloured banner (not in the kit, built from its tokens). */
  variant?: 'primary' | 'secondary' | 'contrast' | 'black'
  /** Faded and not clickable (the link loses its href), e.g. "Ödə" with nothing selected. */
  disabled?: boolean
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>

/** Kit `regular/primary` | `regular/secondary` button (sentiment=brand), rendered as a link. Hover = kit `state=hover`. */
export function Button({
  href,
  children,
  iconLeft,
  iconRight,
  size = 'medium',
  variant = 'primary',
  disabled,
  className,
  ...rest
}: ButtonProps) {
  const iconSize = size === 'small' ? 16 : 20
  return (
    <a
      href={disabled ? undefined : href}
      role={disabled ? 'link' : undefined}
      aria-disabled={disabled || undefined}
      className={cx(
        s.button,
        size === 'small' && s.small,
        size === 'large' && s.large,
        variant === 'secondary' && s.secondary,
        variant === 'contrast' && s.contrast,
        variant === 'black' && s.black,
        disabled && s.disabled,
        className,
      )}
      {...rest}
    >
      {iconLeft && <MaskIcon src={iconLeft} size={iconSize} />}
      <span>{children}</span>
      {iconRight && <MaskIcon src={iconRight} size={iconSize} />}
    </a>
  )
}
