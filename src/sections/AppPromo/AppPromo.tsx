import promoDesktop from '../../assets/images/app-promo-desktop.png'
import promoMobile from '../../assets/images/app-promo-mobile.png'
import { StoreBadge } from '../../components/StoreBadge/StoreBadge'
import { cx } from '../../lib/cx'
import s from './AppPromo.module.css'

/** Kit `block / app-promo` (7072:424) — desktop: white card, title left + phones/download card right; mobile: 358 layout. */
export function AppPromo({ surface = 'primary' }: { surface?: 'primary' | 'secondary' }) {
  return (
    <section className={s.section} aria-labelledby="app-promo-title">
      <div data-fade className={cx(s.block, surface === 'secondary' && s.secondary)}>
        <div className={s.header}>
          <h2 id="app-promo-title" className={s.title}>
            <span className={s.brand}>mygov</span> mobile ilə hər şey yaxşıdır
          </h2>
          <p className={s.subtitle}>Süni intellekt əsaslı axtarışdan istifadə edin</p>
        </div>

        <div className={s.visual}>
          <picture className={s.picture}>
            <source media="(max-width: 767px)" srcSet={promoMobile} width={1074} height={543} />
            <img src={promoDesktop} width={1992} height={660} alt="mygov mobil tətbiqinin ekranları" className={s.image} />
          </picture>
          <div className={s.card}>
            <div className={s.cardText}>
              <p className={s.cardTitle}>
                <span className={s.brand}>MyGov</span> Mobile
              </p>
              <p className={s.cardSubtitle}>Tətbiqi yükləyin və xidmətlərdən yararlanın</p>
            </div>
            <div className={s.badges}>
              <StoreBadge type="google-play" className={s.badge} />
              <StoreBadge type="app-store" className={s.badge} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
