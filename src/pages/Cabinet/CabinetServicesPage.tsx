import { CategoryHub } from '../../sections/cabinet/CategoryHub/CategoryHub'
import { CabinetLayout } from './CabinetLayout'

/** Şəxsi kabinet · Xidmətlər (Figma "Kabinet / Xidmətlər — Desktop", 451:8287). */
export function CabinetServicesPage() {
  return (
    <CabinetLayout current="xidmetler">
      <CategoryHub />
    </CabinetLayout>
  )
}
