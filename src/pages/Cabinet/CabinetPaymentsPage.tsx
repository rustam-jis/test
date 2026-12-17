import { PaymentsView, TemplatesView, UtilitiesView } from '../../sections/cabinet/Payments/Payments'
import { CabinetLayout } from './CabinetLayout'

/** Kabinet · Ödənişlər (Figma 300:87527): the tabs page, Şablonlar and Kommunal. */
export function CabinetPaymentsPage({ view }: { view: 'tabs' | 'sablonlar' | 'kommunal' }) {
  return (
    <CabinetLayout current="odenisler" inner={view !== 'tabs'}>
      {view === 'sablonlar' ? <TemplatesView /> : view === 'kommunal' ? <UtilitiesView /> : <PaymentsView />}
    </CabinetLayout>
  )
}
