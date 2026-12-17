import { NavTop } from '../../sections/NavTop/NavTop'
import { NavMenu } from '../../sections/NavMenu/NavMenu'
import { Hero } from '../../sections/Hero/Hero'
import { CatalogCards } from '../../sections/CatalogCards/CatalogCards'
import { AppPromo } from '../../sections/AppPromo/AppPromo'
import { News } from '../../sections/News/News'
import { SiteFooter } from '../../sections/SiteFooter/SiteFooter'
/* Same page shell and hero gradient as V-1 */
import s from '../Home/HomePage.module.css'

/**
 * Citizen Website · Əsas səhifə V-5 — a copy of V-1 whose segmented catalog block shows
 * big service cards built like the V-3 life-event card: 3 rows of 4 (the last one "Hamısı"),
 * gathering in from the sides as the block scrolls into view.
 */
export function HomeV5Page() {
  return (
    <div className={`${s.page} scroll-fade`}>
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
        <Hero />
        <CatalogCards card="tile" gather lifeEventArt="3d" />
        <AppPromo />
        <News />
      </main>
      <div className={s.layer}>
        <SiteFooter />
      </div>
    </div>
  )
}
