import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import s from './BlockHeader.module.css'

type BlockHeaderProps = {
  id?: string
  title: ReactNode
  subtitle?: ReactNode
  /** Right-hand `action` slot (desktop). */
  action?: ReactNode
  /** large (default): Title/title-1 (Home). small: Healine/heading-1 + Subtitle/subtitle-2 (Kabinet). */
  size?: 'large' | 'small'
  className?: string
}

/** Kit `block / headers` · section. */
export function BlockHeader({ id, title, subtitle, action, size = 'large', className }: BlockHeaderProps) {
  return (
    <div className={cx(s.header, size === 'small' && s.small, className)}>
      <div className={s.text}>
        <h2 id={id} className={s.title}>
          {title}
        </h2>
        {subtitle && <p className={s.subtitle}>{subtitle}</p>}
      </div>
      {action && <div className={s.action}>{action}</div>}
    </div>
  )
}
