import logo from '../../../assets/logos/mygov-sidebar.svg'
import logoDark from '../../../assets/logos/mygov-sidebar-dark.svg'
import logOut from '../../../assets/cabinet/icons/log-out.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { Counter } from '../../../components/Counter/Counter'
import { IconButton } from '../../../components/IconButton/IconButton'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { ThemeToggle } from '../../../components/ThemeToggle/ThemeToggle'
import { cabinetNavGroups, cabinetUser } from '../../../data/cabinet'
import { cx } from '../../../lib/cx'
import { useUnreadCount } from '../../../lib/notifications'
import { useTheme } from '../../../lib/theme'
import s from './Sidebar.module.css'

/** `kabinet / sidebar` (Figma 279:23) — desktop only; mobile uses the chips row instead. */
export function Sidebar({ current }: { current: string }) {
  const isDark = useTheme() === 'dark'
  const unread = useUnreadCount()

  return (
    <aside className={s.sidebar} aria-label="Şəxsi kabinet">
      <div className={s.head}>
        <a href="/" aria-label="mygov — Əsas səhifə">
          <img src={isDark ? logoDark : logo} width={96} height={24} alt="mygov" />
        </a>
      </div>
      <hr className={s.rule} />

      <nav className={s.nav} aria-label="Kabinet menyusu">
        {cabinetNavGroups.map((group) => (
          <div key={group.id} className={s.group}>
            {group.title && <h2 className={s.groupTitle}>{group.title}</h2>}
            <ul className={s.items}>
              {group.items.map((item) => {
                const active = item.id === current
                const count = item.id === 'bildirisler' ? unread : item.count
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cx(s.item, active && s.active)}
                    >
                      <MaskIcon src={item.icon} size={20} className={s.icon} />
                      <span className={s.label}>{item.label}</span>
                      {count ? (
                        <>
                          <Counter value={count} />
                          <span className="visually-hidden">, {count} yeni</span>
                        </>
                      ) : null}
                      {item.tag && (
                        <Lozenge type={active ? 'neutral-white' : 'positive'} className={s.tag}>
                          {item.tag}
                        </Lozenge>
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className={s.foot}>
        <div className={s.theme}>
          <ThemeToggle />
        </div>
        <hr className={s.rule} />
        <div className={s.user}>
          {/* Hesab tənzimləmələri — the mobile app's account card */}
          <a href="#" className={s.account} aria-label={`Hesab tənzimləmələri: ${cabinetUser.fullName}`}>
            <Avatar size={40} photo={cabinetUser.photo} photoCrop={cabinetUser.photoCrop} />
            <span className={s.userText}>
              <span className={s.userName}>{cabinetUser.fullName}</span>
              <span className={s.userFin}>FİN: {cabinetUser.fin}</span>
            </span>
          </a>
          <IconButton icon={logOut} label="Çıxış" bg="gray" href="/" />
        </div>
      </div>
    </aside>
  )
}
