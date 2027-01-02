import { GovAiAssistant } from '../../components/GovAi/GovAiAssistant'
import { findContract } from '../../data/work'
import { CertificateView } from '../../sections/cabinet/Work/Certificate'
import { ContractView } from '../../sections/cabinet/Work/Contract'
import { WorkView } from '../../sections/cabinet/Work/Work'
import { CabinetLayout } from './CabinetLayout'

/**
 * Məlumatlar və xidmətlər · Məşğulluq; `arayis` — ordering a certificate, a contract id — that contract, both with GovAI beside
 * them instead of the floating one. Any other address shows the category.
 */
export function CabinetWorkPage({ item }: { item?: string }) {
  const contract = item ? findContract(item) : undefined
  if (item === 'arayis' || contract) {
    return <CabinetLayout current="xidmetler">{contract ? <ContractView contract={contract} /> : <CertificateView />}</CabinetLayout>
  }
  return (
    <CabinetLayout current="xidmetler">
      <WorkView />
      <GovAiAssistant section="mesgulluq" />
    </CabinetLayout>
  )
}
