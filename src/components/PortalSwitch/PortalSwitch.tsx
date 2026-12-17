import { portals } from '../../data/home'
import { cx } from '../../lib/cx'
import s from './PortalSwitch.module.css'

/** "Portallar" pill pair in nav / top (Vətəndaşlar · Biznes). */
export function PortalSwitch({ className }: { className?: string }) {
  return (
    <nav aria-label="Portallar" className={cx(s.portals, className)}>
      {portals.map((p) => (
        <a
          key={p.label}
          href={p.href}
          aria-current={p.current ? 'page' : undefined}
          className={cx(s.portal, p.current && s.current)}
        >
          {p.label}
        </a>
      ))}
    </nav>
  )
}
