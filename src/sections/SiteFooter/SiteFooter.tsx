import divider from '../../assets/icons/divider.svg'
import rinn from '../../assets/logos/rinn.png'
import iria from '../../assets/logos/iria.png'
import type { CSSProperties } from 'react'
import { MaskIcon } from '../../components/MaskIcon/MaskIcon'
import { StoreBadge } from '../../components/StoreBadge/StoreBadge'
import { footerColumns, socialLinks } from '../../data/home'
import { cx } from '../../lib/cx'
import s from './SiteFooter.module.css'

/** Kit `divider` line, painted in border/primary so it follows the theme. */
const dividerMask = { '--icon': `url("${divider}")` } as CSSProperties

/** Kit `block / footer` · color=white (default) | gray (Home V-2, on the white page). */
export function SiteFooter({ color = 'white' }: { color?: 'white' | 'gray' }) {
  return (
    <footer className={s.footer}>
      <div className={cx(s.card, color === 'gray' && s.gray)}>
        <nav aria-label="Sayt keçidləri" className={s.links}>
          {footerColumns.map((column) => (
            <div key={column.id} className={cx(s.column, s[column.id])}>
              <h2 className={s.heading}>{column.title}</h2>
              <ul className={s.list}>
                {column.links.map((link, i) => (
                  <li key={`${link}-${i}`}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <span aria-hidden="true" className={cx('mask-icon', s.divider)} style={dividerMask} />

        <div className={s.middle}>
          <div className={s.group}>
            <p className={s.label}>Bizi izləyin</p>
            <ul className={s.socials}>
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a href={social.href} aria-label={social.name} className={s.social}>
                    <MaskIcon src={social.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={cx(s.group, s.app)}>
            <p className={s.label}>Mobil tətbiqi yükləyin</p>
            <div className={s.badges}>
              <StoreBadge type="google-play" />
              <StoreBadge type="app-store" />
            </div>
          </div>
        </div>

        <span aria-hidden="true" className={cx('mask-icon', s.divider)} style={dividerMask} />

        <div className={s.bottom}>
          <img src={rinn} width={175} height={52} alt="Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi" className={s.logoRinn} />
          <p className={s.copyright}>© 2026 · Bütün hüquqlar qorunur</p>
          <img src={iria} width={165} height={48} alt="İnnovasiya və Rəqəmsal İnkişaf Agentliyi" className={s.logoIria} />
        </div>
      </div>
    </footer>
  )
}
