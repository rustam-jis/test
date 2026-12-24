import { NavTop } from '../../sections/NavTop/NavTop'
import { NavMenu } from '../../sections/NavMenu/NavMenu'
import { SkyHero, heroBackdrops, type HeroBackdrop } from '../../sections/v2/SkyHero/SkyHero'
import { AgencyRibbon } from '../../sections/v2/AgencyRibbon/AgencyRibbon'
import { Statement } from '../../sections/v2/Statement/Statement'
import { Stats } from '../../sections/v2/Stats/Stats'
import { CatalogCards } from '../../sections/CatalogCards/CatalogCards'
import { Payments } from '../../sections/Payments/Payments'
import { SignInPromo } from '../../sections/SignInPromo/SignInPromo'
import { AppPromo } from '../../sections/AppPromo/AppPromo'
import { News } from '../../sections/News/News'
import { SiteFooter } from '../../sections/SiteFooter/SiteFooter'
/* Same white page shell as V-2 */
import s from '../HomeV2/HomeV2Page.module.css'
import v6 from './HomeV6Page.module.css'

/**
 * Citizen Website · Əsas səhifə V-6 — a copy of V-2 with the V-5 catalog block (big cards,
 * 3 segments, 3D life-event art) above the app banner: 2 rows of 4, the last card "Hamısı", gathering in
 * from the sides on scroll. Cards are background/primary on the white page.
 * The hero asks "Sizə necə kömək edə bilərəm?" and has two buttons under the 3D cards (Figma 347:8224).
 * Between the cards and the app banner: the payments block (title + 14 providers) and the sign-in banner.
 */
/** The hero shows the light V-1 background; `?bg=clouds` brings back "Bulud dənizi", `?bg=sky` the Figma sky photo. */
function backdropFromUrl(): HeroBackdrop {
  const bg = new URLSearchParams(window.location.search).get('bg')
  return heroBackdrops.find((b) => b === bg) ?? 'glow'
}

export function HomeV6Page() {
  const backdrop = backdropFromUrl()
  return (
    <div className={`${s.page} scroll-fade`}>
      <NavTop />
      <header className={s.header}>
        <NavMenu tone={backdrop === 'glow' ? 'flush' : 'inverse'} />
      </header>
      <main className={s.main}>
        <SkyHero backdrop={backdrop} copy="question" />
        <AgencyRibbon />
        <Statement />
        <Stats />
        <div className={v6.more} aria-hidden="true" />
        <CatalogCards card="tile" rows={2} page="white" gather lifeEventArt="3d" search />
        <div className={v6.more} aria-hidden="true" />
        <Payments />
        <div className={v6.more} aria-hidden="true" />
        <SignInPromo />
        <AppPromo surface="secondary" />
        <News />
      </main>
      <SiteFooter color="gray" />
    </div>
  )
}
