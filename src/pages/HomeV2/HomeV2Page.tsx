import { NavTop } from '../../sections/NavTop/NavTop'
import { NavMenu } from '../../sections/NavMenu/NavMenu'
import { SkyHero, heroBackdrops, type HeroBackdrop } from '../../sections/v2/SkyHero/SkyHero'
import { AgencyRibbon } from '../../sections/v2/AgencyRibbon/AgencyRibbon'
import { Statement } from '../../sections/v2/Statement/Statement'
import { Stats } from '../../sections/v2/Stats/Stats'
import { AppPromo } from '../../sections/AppPromo/AppPromo'
import { News } from '../../sections/News/News'
import { SiteFooter } from '../../sections/SiteFooter/SiteFooter'
import s from './HomeV2Page.module.css'

/**
 * Citizen Website · Əsas səhifə V-2 — Figma "Opsiya 7 — Desktop · Səma hero + 3D kartlar" (347:8224).
 * White page; nav / menu overlays the sky hero. App promo comes before the news, as on V-3.
 * There is no mobile frame for this option, so the mobile layout is adapted from the desktop one.
 */
/** The hero shows the "Bulud dənizi" background; `/v2?bg=sky` brings back the Figma sky photo. */
function backdropFromUrl(): HeroBackdrop {
  const bg = new URLSearchParams(window.location.search).get('bg')
  return heroBackdrops.find((b) => b === bg) ?? 'clouds'
}

export function HomeV2Page() {
  return (
    <div className={`${s.page} scroll-fade`}>
      <NavTop />
      <header className={s.header}>
        <NavMenu tone="inverse" />
      </header>
      <main className={s.main}>
        <SkyHero backdrop={backdropFromUrl()} />
        <AgencyRibbon />
        <Statement />
        <Stats />
        <AppPromo surface="secondary" />
        <News />
      </main>
      <SiteFooter color="gray" />
    </div>
  )
}
