import { CardsView } from '../../sections/cabinet/Payments/Cards'
import { PaidHistoryView } from '../../sections/cabinet/Payments/PaidHistory'
import { PaymentsView, TemplatesView } from '../../sections/cabinet/Payments/Payments'
import { UtilitiesView } from '../../sections/cabinet/Payments/Utilities'
import { UtilityPaymentView } from '../../sections/cabinet/Payments/UtilityPayment'
import { utilities } from '../../data/cabinetPayments'
import { CabinetLayout } from './CabinetLayout'

export type PaymentsPageView = 'sablonlar' | 'kommunal' | 'tarixce' | 'kartlar'

/** Kabinet · Ödənişlər (Figma section 533:1087): the main page, Şablonlar, Kommunal and paying a provider, Tarixçə, Kartlar. */
export function CabinetPaymentsPage({ view, item }: { view?: PaymentsPageView; item?: string }) {
  const utility = view === 'kommunal' ? utilities.find(({ id }) => id === item) : undefined
  return (
    <CabinetLayout current="odenisler">
      {utility ? (
        <UtilityPaymentView utility={utility} />
      ) : view === 'kommunal' ? (
        <UtilitiesView />
      ) : view === 'sablonlar' ? (
        <TemplatesView />
      ) : view === 'tarixce' ? (
        <PaidHistoryView />
      ) : view === 'kartlar' ? (
        <CardsView />
      ) : (
        <PaymentsView />
      )}
    </CabinetLayout>
  )
}
