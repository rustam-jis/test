import zap from '../../../assets/v2/zap-28.svg'
import photoOvlad from '../../../assets/v2/photo-ovlad.png'
import photoAile from '../../../assets/v2/photo-aile.png'
import photoEv from '../../../assets/v2/photo-4.png'
import { cx } from '../../../lib/cx'
import s from './Statement.module.css'

/** Figma `mygov haqqında` (352:8513): three-line statement with an icon tile and a looping family clip. */
export function Statement() {
  return (
    <section className={s.section} aria-labelledby="v2-statement">
      <h2 id="v2-statement" className={s.statement}>
        <span className={s.line}>Vətəndaşla dövlət arasında</span>
        <span className={s.line}>
          daha sadə,
          <span className={cx(s.tile, s.brand)}>
            <img src={zap} width={28} height={28} alt="" className={s.icon} />
          </span>
          daha sürətli
        </span>
        <span className={cx(s.line, s.muted)}>
          və
          <span className={cx(s.tile, s.family)} aria-hidden="true">
            <span className={cx(s.shot, s.baby)}>
              <img src={photoOvlad} alt="" />
            </span>
            <span className={cx(s.shot, s.wedding)}>
              <img src={photoAile} alt="" />
            </span>
            <span className={cx(s.shot, s.home)}>
              <img src={photoEv} alt="" />
            </span>
          </span>
          hər kəs üçün əlçatan
        </span>
      </h2>
    </section>
  )
}
