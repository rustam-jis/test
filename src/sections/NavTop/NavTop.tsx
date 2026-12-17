import gerb from '../../assets/logos/gerb.png'
import { PortalSwitch } from '../../components/PortalSwitch/PortalSwitch'
import s from './NavTop.module.css'

/**
 * Kit `nav / top` (7041:2512). Desktop: portals left, info right, padding 10/120.
 * Mobile: info centred over full-width portals. 0.5px border/primary underneath.
 */
export function NavTop() {
  return (
    <div className={s.navTop}>
      <div className={s.inner}>
        <PortalSwitch className={s.portals} />
        <p className={s.info}>
          <img src={gerb} width={16} height={18} alt="" className={s.gerb} />
          <span>Azərbaycan Respublikasının rəsmi dövlət platforması</span>
        </p>
      </div>
    </div>
  )
}
