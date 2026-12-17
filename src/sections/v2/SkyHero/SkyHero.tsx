import { useId } from 'react'
import logIn from '../../../assets/icons/log-in.svg'
import sky from '../../../assets/v2/sky.png'
import star from '../../../assets/v2/star-16.svg'
import { Button } from '../../../components/Button/Button'
import { SearchAi } from '../../../components/SearchAi/SearchAi'
import { cx } from '../../../lib/cx'
import { CardArc } from '../CardArc/CardArc'
import s from './SkyHero.module.css'

/**
 * Hero background options (both blue, both under the same #1761d9 scrim):
 * - sky    — Figma photo
 * - clouds — "Bulud dənizi": CSS sky gradient with procedural SVG clouds rising from the bottom (default)
 * - glow   — the light V-1 background (white → light blue, purple glow, warm corners), dark text, no scrim
 */
export const heroBackdrops = ['sky', 'clouds', 'glow'] as const
export type HeroBackdrop = (typeof heroBackdrops)[number]

/** Soft clouds from fractal noise: white, alpha from the noise, kept to the lower part by a mask. */
function CloudLayer() {
  const id = 'clouds' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <>
      <svg className={cx(s.cloudLayer, s.cloudsFar)} width="100%" height="100%">
        <filter id={`${id}-far`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0022 0.0065" numOctaves="5" seed="4" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.4 0 0 0 -1.05" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id}-far)`} />
      </svg>
      <svg className={cx(s.cloudLayer, s.cloudsNear)} width="100%" height="100%">
        <filter id={`${id}-near`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0035 0.009" numOctaves="6" seed="9" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.4 0 0 0 -1.45" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id}-near)`} />
      </svg>
    </>
  )
}

type SkyHeroProps = {
  backdrop?: HeroBackdrop
  /** `statement` (default) — V-2: two-line title, rating pill. `question` — V-6: one-line question, cards that open something, two buttons under them. */
  copy?: 'statement' | 'question'
}

/** Figma `Hero · səma` (347:8371): sky card, AI search, 3D card arc. nav / menu sits on top of it. */
export function SkyHero({ backdrop = 'clouds', copy = 'statement' }: SkyHeroProps) {
  const question = copy === 'question'
  return (
    <section className={cx(s.hero, question && s.question, backdrop === 'glow' && s.onLight)} aria-labelledby="v2-hero-title">
      <div className={cx(s.backdrop, s[backdrop])} aria-hidden="true">
        {backdrop === 'sky' && <img src={sky} alt="" className={s.sky} />}
        {backdrop === 'clouds' && <CloudLayer />}
        {backdrop !== 'glow' && <span className={s.scrim} />}
      </div>

      <div className={s.content}>
        {question ? (
          <>
            <h1 id="v2-hero-title" className={s.title}>
              Sizə necə kömək edə bilərəm?
            </h1>
            <p className={s.subtitle}>5 milyon istifadəçi, 850+ xidmət, bir platforma</p>
          </>
        ) : (
          <>
            <h1 id="v2-hero-title" className={s.title}>
              <span className={s.line}>Bütün dövlət xidmətləri</span>
              <span className={s.accent}>süni intellektlə bir yerdə</span>
            </h1>
            <p className={s.subtitle}>
              32 dövlət qurumunun 840-dan çox xidmətini bir yerdə axtarın, müraciət edin və ödəyin — növbəsiz və kağızsız.
            </p>
          </>
        )}
        <SearchAi />
      </div>

      <div className={s.arcSlot}>
        <CardArc cards={question ? 'links' : 'picture'} />
      </div>

      {question ? (
        <div className={s.actions}>
          <div className={s.actionsRow}>
            {/* AboutLauncher puts its "mygov nədir?" button here */}
            <span data-about-slot="" className={s.aboutSlot} />
            <Button href="/kabinet" size="large" iconLeft={logIn}>
              Daxil ol
            </Button>
          </div>
        </div>
      ) : (
        <p className={s.rating}>
          <span className={s.score}>
            <img src={star} width={16} height={16} alt="Reytinq, 5 üzərindən" />
            4,8
          </span>
          <span>2 milyondan çox vətəndaş mygov-a etibar edir</span>
        </p>
      )}
    </section>
  )
}
