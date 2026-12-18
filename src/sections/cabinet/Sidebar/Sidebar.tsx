import logo from '../../../assets/logos/mygov-sidebar.svg'
import logoDark from '../../../assets/logos/mygov-sidebar-dark.svg'
import logOut from '../../../assets/cabinet/icons/log-out.svg'
import panelIcon from '../../../assets/cabinet/icons/panel-left-20.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { Counter } from '../../../components/Counter/Counter'
import { IconButton } from '../../../components/IconButton/IconButton'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { ThemeToggle } from '../../../components/ThemeToggle/ThemeToggle'
import { cabinetNavGroups, cabinetUser } from '../../../data/cabinet'
import { cx } from '../../../lib/cx'
import { useUnreadCount } from '../../../lib/notifications'
import { setSidebarCollapsed, useSidebarCollapsed } from '../../../lib/sidebar'
import { useTheme } from '../../../lib/theme'
import s from './Sidebar.module.css'

/**
 * `kabinet / sidebar` (Figma 279:23) — desktop only; mobile uses the chips row instead.
 * The button next to the logo folds it to an icon rail (labels, group titles and the user's name hide; each icon keeps its name as a tooltip).
 */
export function Sidebar({ current }: { current: string }) {
  const isDark = useTheme() === 'dark'
  const unread = useUnreadCount()
  const collapsed = useSidebarCollapsed()

  return (
    <aside className={cx(s.sidebar, collapsed && s.collapsed)} aria-label="Şəxsi kabinet">
      <div className={s.head}>
        <a href="/" aria-label="mygov — Əsas səhifə" className={s.logo}>
          <img src={isDark ? logoDark : logo} width={96} height={24} alt="mygov" />
        </a>
        <button
          type="button"
          className={s.toggle}
          aria-expanded={!collapsed}
          aria-label={collapsed ? 'Menyunu aç' : 'Menyunu yığ'}
          title={collapsed ? 'Menyunu aç' : 'Menyunu yığ'}
          onClick={() => setSidebarCollapsed(!collapsed)}
        >
          <MaskIcon src={panelIcon} size={20} />
        </button>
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
                      title={collapsed ? item.label : undefined}
                    >
                      <MaskIcon src={item.icon} size={20} className={s.icon} />
                      <span className={s.label}>{item.label}</span>
                      {count ? (
                        <>
                          <Counter value={count} className={s.counter} />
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
          <ThemeToggle compact={collapsed} />
        </div>
        <hr className={s.rule} />
        <div className={s.user}>
          {/* Hesab tənzimləmələri — the mobile app's account card */}
          <a
            href="#"
            className={s.account}
            aria-label={`Hesab tənzimləmələri: ${cabinetUser.fullName}`}
            title={collapsed ? cabinetUser.fullName : undefined}
          >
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
