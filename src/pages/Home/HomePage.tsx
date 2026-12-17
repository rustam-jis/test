import { NavTop } from '../../sections/NavTop/NavTop'
import { NavMenu } from '../../sections/NavMenu/NavMenu'
import { Hero } from '../../sections/Hero/Hero'
import { Categories } from '../../sections/Categories/Categories'
import { AppPromo } from '../../sections/AppPromo/AppPromo'
import { News } from '../../sections/News/News'
import { SiteFooter } from '../../sections/SiteFooter/SiteFooter'
import s from './HomePage.module.css'

/** Citizen Website · Əsas səhifə (Figma 319:77764 desktop / 319:77787 mobile). */
export function HomePage() {
  return (
    <div className={s.page}>
      <div className={s.backdrop} aria-hidden="true">
        <div className={s.backdropGradient} />
      </div>
      <div className={s.layer}>
        <NavTop />
      </div>
      {/* Only nav / menu sticks; nav / top scrolls away (kit nav / menu state=scroll). */}
      <header className={s.header}>
        <NavMenu />
      </header>
      <main className={s.main}>
        <Hero />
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
