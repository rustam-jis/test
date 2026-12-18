import type { ReactNode } from 'react'
import { NavTop } from '../../sections/NavTop/NavTop'
import { Sidebar } from '../../sections/cabinet/Sidebar/Sidebar'
import { MobileHeader } from '../../sections/cabinet/MobileHeader/MobileHeader'
import { CabinetSearch } from '../../sections/cabinet/CabinetSearch/CabinetSearch'
import { ChipsNav } from '../../sections/cabinet/ChipsNav/ChipsNav'
import { cx } from '../../lib/cx'
import { useSidebarCollapsed } from '../../lib/sidebar'
import s from './CabinetLayout.module.css'

/**
 * Cabinet frame: sticky sidebar (280) + work area (860), 60 apart; the greeting and search panel tops Ana səhifə only. No footer / Rəy bildirin in the cabinet.
 * Mobile: the sidebar gives way to nav / top, a logo bar and the chips row (mobile frame 280:465).
 */
export function CabinetLayout({
  current,
  children,
}: {
  /** Id of the open item in `cabinetNavGroups`. */
  current: string
  children: ReactNode
}) {
  const collapsed = useSidebarCollapsed()
  return (
    <div className={s.page}>
      <div className={s.mobileTop}>
        <NavTop />
      </div>
      <div className={cx(s.shell, collapsed && s.wide)}>
        <div className={s.sidebar}>
          <Sidebar current={current} />
        </div>
        <main className={s.main}>
          <MobileHeader />
          <ChipsNav current={current} />
          {/* Only Ana səhifə has the greeting and search panel; every other page has its own title and plain search, or a breadcrumb and back button. */}
          {current === 'esas' && <CabinetSearch chips />}
          {children}
          <p className={s.copyright}>© 2026 mygov · Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi</p>
        </main>
      </div>
    </div>
  )
}
