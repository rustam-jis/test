import { NotificationsView } from '../../sections/cabinet/Notifications/Notifications'
import { CabinetLayout } from './CabinetLayout'

/** Kabinet · Bildirişlər (Figma 524:1091, detail 524:1677, selection 524:2259). */
export function CabinetNotificationsPage() {
  return (
    <CabinetLayout current="bildirisler" inner>
      <NotificationsView />
    </CabinetLayout>
  )
}
