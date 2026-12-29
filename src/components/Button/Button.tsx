import type { AnchorHTMLAttributes, MouseEventHandler, ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './Button.module.css'

type ButtonProps = {
  /** A link; leave it out for a real button (`onClick`, or `type="submit"` in a form). */
  href?: string
  type?: 'button' | 'submit'
  onClick?: MouseEventHandler<HTMLElement>
  children: ReactNode
  /** Kit icon, painted in the label colour. */
  iconLeft?: string
  iconRight?: string
  /** Kit `size`: large (48 tall), medium (default, 20px icons) or small (16px icons). */
  size?: 'large' | 'medium' | 'small'
  /** Kit `regular/primary` (default) or `regular/secondary` — both sentiment=brand; `contrast` — regular/primary on a coloured banner (white fill, dark text); `black` — surface/black fill on a coloured banner (not in the kit, built from its tokens); `danger` — sentiment=negative, for deleting. */
  variant?: 'primary' | 'secondary' | 'contrast' | 'black' | 'danger'
  /** Faded and not clickable (the link loses its href), e.g. "Ödə" with nothing selected. */
  disabled?: boolean
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children' | 'type' | 'onClick'>

/** Kit `regular/primary` | `regular/secondary` button (sentiment=brand), a link or a button. Hover = kit `state=hover`. */
export function Button({
  href,
  children,
  iconLeft,
  iconRight,
  size = 'medium',
  variant = 'primary',
  disabled,
  className,
  type = 'button',
  onClick,
  ...rest
}: ButtonProps) {
  const iconSize = size === 'small' ? 16 : 20
  const classes = cx(
    s.button,
    size === 'small' && s.small,
    size === 'large' && s.large,
    variant === 'secondary' && s.secondary,
    variant === 'contrast' && s.contrast,
    variant === 'black' && s.black,
    variant === 'danger' && s.danger,
    disabled && (href === undefined ? s.off : s.disabled),
    className,
  )
  const content = (
    <>
      {iconLeft && <MaskIcon src={iconLeft} size={iconSize} />}
      <span>{children}</span>
      {iconRight && <MaskIcon src={iconRight} size={iconSize} />}
    </>
  )
  if (href === undefined) {
    return (
      <button type={type} disabled={disabled} className={classes} onClick={onClick}>
        {content}
      </button>
    )
  }
  return (
    <a href={disabled ? undefined : href} role={disabled ? 'link' : undefined} aria-disabled={disabled || undefined} className={classes} onClick={onClick} {...rest}>
      {content}
    </a>
  )
}
