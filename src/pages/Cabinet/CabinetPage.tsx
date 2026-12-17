import { HomeCards } from '../../sections/cabinet/HomeCards/HomeCards'
import { PromoRow } from '../../sections/cabinet/PromoRow/PromoRow'
import { PaymentDebts, RecentApplications } from '../../sections/cabinet/Activity/Activity'
import { Accesses, EmergencyNumbers, Insurances, Notifications } from '../../sections/cabinet/Widgets/Widgets'
import { CabinetLayout } from './CabinetLayout'
import s from './CabinetPage.module.css'

/**
 * Şəxsi kabinet · Ana səhifə (Figma "Kabinet / Ana səhifə — Desktop", 280:62).
 * V-2 (`/kabinet/v2`) hides "Əsas məlumatlarım"; the category cards stay on the Xidmətlər page.
 */
export function CabinetPage({ categoryCards = true }: { categoryCards?: boolean }) {
  return (
    <CabinetLayout current="esas">
      <h1 className="visually-hidden">Şəxsi kabinet</h1>
      <Notifications />
      <div className={s.pair}>
        <RecentApplications />
        <PaymentDebts />
      </div>
      {categoryCards && <HomeCards />}
      <Accesses />
      <div className={s.pair}>
        <Insurances />
        <EmergencyNumbers />
      </div>
      <PromoRow />
    </CabinetLayout>
  )
}
