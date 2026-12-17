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
 * Citizen Website · Əsas səhifə V-4 — a copy of V-1 whose segmented catalog block shows
 * large button-style service cards (icon tile + name + "N xidmət").
 */
export function HomeV4Page() {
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
        <Hero />
        <CatalogCards card="button" />
        <AppPromo />
        <News />
      </main>
      <div className={s.layer}>
        <SiteFooter />
      </div>
    </div>
  )
}
