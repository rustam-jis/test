import { ChatHistoryView } from '../../sections/cabinet/GovAi/ChatHistory'
import { ChatView } from '../../sections/cabinet/GovAi/Chat'
import { CabinetLayout } from './CabinetLayout'

/** Kabinet · GovAI (Figma website section 318:64920): the chat, and Söhbət tarixçəsi. */
export function CabinetGovAiPage({ history }: { history: boolean }) {
  return (
    <CabinetLayout current="govai" focused>
      {history ? <ChatHistoryView /> : <ChatView />}
    </CabinetLayout>
  )
}
