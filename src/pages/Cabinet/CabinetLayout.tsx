import type { ReactNode } from 'react'
import { NavTop } from '../../sections/NavTop/NavTop'
import { Sidebar } from '../../sections/cabinet/Sidebar/Sidebar'
import { MobileHeader } from '../../sections/cabinet/MobileHeader/MobileHeader'
import { CabinetSearch } from '../../sections/cabinet/CabinetSearch/CabinetSearch'
import { ChipsNav } from '../../sections/cabinet/ChipsNav/ChipsNav'
import s from './CabinetLayout.module.css'

/**
 * Cabinet frame: sticky sidebar (280) + work area (860), 60 apart; the same search panel tops every page. No footer / Rəy bildirin in the cabinet.
 * Mobile: the sidebar gives way to nav / top, a logo bar and the chips row (mobile frame 280:465).
 */
export function CabinetLayout({
  current,
  inner,
  children,
}: {
  /** Id of the open item in `cabinetNavGroups`. */
  current: string
  /** No greeting and search panel on top: second-level pages (breadcrumb + back button), and Bildirişlər / Tarixçəm with their own search. */
  inner?: boolean
  children: ReactNode
}) {
  return (
    <div className={s.page}>
      <div className={s.mobileTop}>
        <NavTop />
      </div>
      <div className={s.shell}>
        <div className={s.sidebar}>
          <Sidebar current={current} />
        </div>
        <main className={s.main}>
          <MobileHeader />
          <ChipsNav current={current} />
          {/* Sənədlər, Ödənişlər, Bildirişlər and Tarixçəm keep the search without the chips under it; second-level pages drop it. */}
          {!inner && <CabinetSearch chips={current === 'esas' || current === 'xidmetler'} />}
          {children}
          <p className={s.copyright}>© 2026 mygov · Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi</p>
        </main>
      </div>
    </div>
  )
}
