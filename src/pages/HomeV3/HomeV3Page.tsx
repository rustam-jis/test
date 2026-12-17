import { NavTop } from '../../sections/NavTop/NavTop'
import { NavMenu } from '../../sections/NavMenu/NavMenu'
import { Categories } from '../../sections/Categories/Categories'
import { LifeHero } from '../../sections/v3/LifeHero/LifeHero'
import { LifeSlider } from '../../sections/v3/LifeSlider/LifeSlider'
import { AppPromo } from '../../sections/AppPromo/AppPromo'
import { News } from '../../sections/News/News'
import { SiteFooter } from '../../sections/SiteFooter/SiteFooter'
/* Same page shell and sticky hero gradient as V-1 (Home) */
import s from '../Home/HomePage.module.css'

/**
 * Citizen Website · Əsas səhifə V-3 — Figma "Opsiya 4 — Desktop · Həyat hadisələri slayder" (323:9764),
 * on the V-1 hero gradient. The Figma "Xidmətlər" block is replaced by the V-1 catalog block (Categories),
 * and app promo comes before the news, as on V-1 and V-2.
 * There is no mobile frame for this option, so the mobile layout is adapted from the desktop one.
 */
export function HomeV3Page() {
  return (
    <div className={s.page}>
      <div className={s.backdrop} aria-hidden="true">
        <div className={s.backdropGradient} />
      </div>
      <div className={s.layer}>
        <NavTop />
      </div>
      <header className={s.header}>
        <NavMenu />
      </header>
      <main className={s.main}>
        <LifeHero />
        <LifeSlider />
        <Categories />
        <AppPromo />
        <News />
      </main>
      <div className={s.layer}>
        <SiteFooter />
      </div>
    </div>
  )
}
