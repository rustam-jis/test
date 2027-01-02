import { AboutLauncher } from './components/AboutLauncher/AboutLauncher'
import { HomePage } from './pages/Home/HomePage'
import { HomeV2Page } from './pages/HomeV2/HomeV2Page'
import { HomeV3Page } from './pages/HomeV3/HomeV3Page'
import { HomeV4Page } from './pages/HomeV4/HomeV4Page'
import { HomeV5Page } from './pages/HomeV5/HomeV5Page'
import { HomeV6Page } from './pages/HomeV6/HomeV6Page'
import { CabinetPage } from './pages/Cabinet/CabinetPage'
import { CabinetDocumentsPage } from './pages/Cabinet/CabinetDocumentsPage'
import { CabinetNotificationsPage } from './pages/Cabinet/CabinetNotificationsPage'
import { CabinetPaymentsPage, type PaymentsPageView } from './pages/Cabinet/CabinetPaymentsPage'
import { CabinetGovAiPage } from './pages/Cabinet/CabinetGovAiPage'
import { CabinetHistoryPage } from './pages/Cabinet/CabinetHistoryPage'
import { CabinetServicesPage } from './pages/Cabinet/CabinetServicesPage'
import { CabinetWorkPage } from './pages/Cabinet/CabinetWorkPage'

/** Home versions: `/v1` → V-1; `/v2` → V-2 (Figma Opsiya 7); `/v3` → V-3 (Figma Opsiya 4); `/v4`, `/v5` → V-1 with button-style / big service cards; every other path (`/`, `/v6`) → V-6, V-2 with the V-5 catalog block. */
function Home({ path }: { path: string }) {
  if (path === '/v1') return <HomePage />
  if (path === '/v2') return <HomeV2Page />
  if (path === '/v3') return <HomeV3Page />
  if (path === '/v4') return <HomeV4Page />
  if (path === '/v5') return <HomeV5Page />
  return <HomeV6Page />
}

/** `/kabinet` → Şəxsi kabinet · Ana səhifə; `/kabinet/v2` → the same without the category cards; `…/xidmetler` → their Xidmətlər page; `…/xidmetler/mesgulluq/…` → Məşğulluq, `/arayis` (İş yerinə dair arayış) and a contract by its id (`/m-114900`); `…/bildirisler` → Bildirişlər; `…/odenisler(/sablonlar|/kommunal|/kommunal/azeriqaz…|/tarixce|/kartlar)` → Ödənişlər; `…/tarixce` → Tarixçəm; `…/govai(/tarixce)` → GovAI chat and its history; `…/senedler/…` → Sənədlərim and its inner pages; every other path → a Home version with the "mygov nədir?" button. */
export function App() {
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '/kabinet') return <CabinetPage />
  if (path === '/kabinet/v2') return <CabinetPage categoryCards={false} />
  if (path === '/kabinet/xidmetler' || path === '/kabinet/v2/xidmetler') return <CabinetServicesPage />
  if (path === '/kabinet/bildirisler' || path === '/kabinet/v2/bildirisler') return <CabinetNotificationsPage />
  if (path === '/kabinet/tarixce' || path === '/kabinet/v2/tarixce') return <CabinetHistoryPage />
  const govAi = path.match(/^\/kabinet(?:\/v2)?\/govai(\/tarixce)?$/)
  if (govAi) return <CabinetGovAiPage history={Boolean(govAi[1])} />
  const payments = path.match(/^\/kabinet(?:\/v2)?\/odenisler(?:\/(sablonlar|kommunal|tarixce|kartlar)(?:\/([^/]+))?)?$/)
  if (payments) return <CabinetPaymentsPage view={payments[1] as PaymentsPageView | undefined} item={payments[2]} />
  const work = path.match(/^\/kabinet(?:\/v2)?\/xidmetler\/mesgulluq(?:\/([^/]+))?$/)
  if (work) return <CabinetWorkPage item={work[1]} />
  const documents = path.match(/^\/kabinet(?:\/v2)?\/senedler(?:\/(.*))?$/)
  if (documents) return <CabinetDocumentsPage path={documents[1] ?? ''} />
  return (
    <>
      <Home path={path} />
      <AboutLauncher />
    </>
  )
}
