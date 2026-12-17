import { HistoryView } from '../../sections/cabinet/History/History'
import { CabinetLayout } from './CabinetLayout'

/** Kabinet · Tarixçəm — every action of the citizen on one timeline. */
export function CabinetHistoryPage() {
  return (
    <CabinetLayout current="tarixcem" inner>
      <HistoryView />
    </CabinetLayout>
  )
}
