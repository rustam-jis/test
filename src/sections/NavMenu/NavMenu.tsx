import { useRef } from 'react'
import logoDesktop from '../../assets/logos/mygov-desktop.svg'
import logoMobile from '../../assets/logos/mygov-mobile.svg'
import logoDesktopDark from '../../assets/logos/mygov-desktop-dark.svg'
import logoMobileDark from '../../assets/logos/mygov-mobile-dark.svg'
import logoWhite from '../../assets/logos/mygov-desktop-white.svg'
import chevronDown from '../../assets/icons/chevron-down.svg'
import logIn from '../../assets/icons/log-in.svg'
import menu from '../../assets/icons/menu.svg'
import { Button } from '../../components/Button/Button'
import { MaskIcon } from '../../components/MaskIcon/MaskIcon'
import { ThemeToggle } from '../../components/ThemeToggle/ThemeToggle'
import { mainNav } from '../../data/home'
import { cx } from '../../lib/cx'
import { useStuckToTop } from '../../lib/useStuckToTop'
import { HEADER_THEME_TOGGLE_ENABLED, useTheme } from '../../lib/theme'
import s from './NavMenu.module.css'

/**
 * Kit `nav / menu` (guest). Sticky: once it reaches the top of the viewport it
 * switches to `state=scroll` (translucent white-alpha fill + 20px background blur;
 * desktop side padding 120 → 40).
 * `tone="inverse"` — over a photo (Home V-2 sky hero): white logo and menu text, white "Daxil ol"
 * until it sticks, then the usual state=scroll look. `tone="flush"` — the same place on a light hero, usual colours.
 */
export function NavMenu({ tone = 'default' }: { tone?: 'default' | 'inverse' | 'flush' }) {
  // The logo wordmark is text/primary in Figma; the dark export keeps the brand-blue dot.
  const isDark = useTheme() === 'dark'
  const ref = useRef<HTMLDivElement>(null)
  const scrolled = useStuckToTop(ref)
  const onImage = tone === 'inverse' && !scrolled

  return (
    <div
      ref={ref}
      className={cx(s.navMenu, tone !== 'default' && s.inverse, onImage && s.onImage, scrolled && s.scrolled)}
      data-state={scrolled ? 'scroll' : 'default'}
    >
      <div className={s.inner}>
        <div className={s.start}>
          <a href="#" className={s.logo} aria-label="mygov — Əsas səhifə">
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet={onImage ? logoWhite : isDark ? logoMobileDark : logoMobile}
                width={100}
                height={25}
              />
              <img src={onImage ? logoWhite : isDark ? logoDesktopDark : logoDesktop} width={120} height={30} alt="mygov" />
            </picture>
          </a>
        </div>

        <nav aria-label="Əsas menyu" className={s.menu}>
          <ul className={s.menuList}>
            {mainNav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  aria-current={item.current ? 'page' : undefined}
                  className={cx(s.menuItem, item.current && s.current)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button type="button" className={cx(s.menuItem, s.more)} aria-haspopup="menu" aria-expanded="false">
                Daha çox
                <MaskIcon src={chevronDown} size={16} />
              </button>
            </li>
          </ul>
        </nav>

        <div className={s.end}>
          {HEADER_THEME_TOGGLE_ENABLED && <ThemeToggle />}
          <Button href="/kabinet" iconLeft={logIn} className={s.login}>
            Daxil ol
          </Button>
          <button type="button" className={s.burger} aria-label="Menyu">
            <MaskIcon src={menu} size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
