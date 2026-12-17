import { useState, type ReactNode } from 'react'
import arrowRight from '../../assets/icons/arrow-right.svg'
import { Button } from '../../components/Button/Button'
import { CategoryItem } from '../../components/CategoryItem/CategoryItem'
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl'
import {
  agencies,
  categories,
  homeTabs,
  lifeEventsDesktop,
  lifeEventsMobile,
  type HomeTab,
  type LifeEvent,
} from '../../data/home'
import { cx } from '../../lib/cx'
import s from './Categories.module.css'

const ID = 'home-catalog'
/** Desktop shows 7 × 2 in every tab. */
const DESKTOP_ITEMS = 14

/** Desktop: up to 7 columns. Mobile: 4 columns that wrap (kit mobile variants). */
function Grid({ className, children }: { className?: string; children: ReactNode }) {
  return <ul className={cx(s.grid, className)}>{children}</ul>
}

const eventItems = (events: LifeEvent[], size: 24 | 32) =>
  events.map(({ name, href, tone, icon }) => (
    <li key={name}>
      <CategoryItem name={name} href={href} visual={{ kind: 'icon', tone, icon, size }} />
    </li>
  ))

/** Kit `block / category compact` — Kateqoriyalar / Həyat hadisələri / Qurumlar. */
export function Categories() {
  const [tab, setTab] = useState<HomeTab>('kateqoriyalar')

  return (
    <section className={s.section} aria-label="Xidmət kataloqu">
      <div className={s.card}>
        <SegmentedControl items={homeTabs} value={tab} onChange={setTab} label="Kataloq" idPrefix={ID} className={s.tabs} />
        <div role="tabpanel" id={`${ID}-panel-${tab}`} aria-labelledby={`${ID}-tab-${tab}`} className={s.panel}>
          {tab === 'kateqoriyalar' && (
            <Grid>
              {categories.map(({ name, href, tint, layers }) => (
                <li key={name}>
                  <CategoryItem name={name} href={href} visual={{ kind: 'illustration', tint, layers }} />
                </li>
              ))}
            </Grid>
          )}

          {/* Desktop and mobile variants list different events, so each layout has its own list. */}
          {tab === 'heyat-hadiseleri' && (
            <>
              <Grid className={s.desktopOnly}>
                {eventItems(lifeEventsDesktop.slice(0, DESKTOP_ITEMS), 32)}
              </Grid>
              <Grid className={s.mobileOnly}>
                {eventItems(lifeEventsMobile, 24)}
              </Grid>
            </>
          )}

          {tab === 'qurumlar' && (
            <Grid>
              {agencies.map(({ name, href, logo }) => (
                <li key={name}>
                  <CategoryItem name={name} href={href} visual={{ kind: 'logo', logo }} />
                </li>
              ))}
            </Grid>
          )}

          {tab !== 'kateqoriyalar' && (
            <Button href="#" variant="secondary" iconRight={arrowRight} className={s.all}>
              Hamısına bax
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
