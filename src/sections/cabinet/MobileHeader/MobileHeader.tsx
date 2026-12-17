import logoMobile from '../../../assets/logos/mygov-mobile.svg'
import logoMobileDark from '../../../assets/logos/mygov-mobile-dark.svg'
import bell from '../../../assets/cabinet/icons/bell.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { IconButton } from '../../../components/IconButton/IconButton'
import { cabinetUser } from '../../../data/cabinet'
import { notificationsHref } from '../../../data/notifications'
import { useUnreadCount } from '../../../lib/notifications'
import { useTheme } from '../../../lib/theme'
import s from './MobileHeader.module.css'

/** Mobile only: the sidebar is hidden, so the logo, profile and notifications get their own bar. */
export function MobileHeader() {
  const isDark = useTheme() === 'dark'
  return (
    <header className={s.bar}>
      <a href="/" aria-label="mygov — Əsas səhifə">
        <img src={isDark ? logoMobileDark : logoMobile} width={100} height={25} alt="mygov" />
      </a>
      <div className={s.actions}>
        <a href="#" className={s.avatarLink} aria-label="Profil">
          <Avatar size={40} photo={cabinetUser.photo} photoCrop={cabinetUser.photoCrop} />
        </a>
        <IconButton icon={bell} label="Bildirişlər" count={useUnreadCount()} href={notificationsHref} />
      </div>
    </header>
  )
}
