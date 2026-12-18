import sun from '../../assets/icons/theme-sun.svg'
import moon from '../../assets/icons/theme-moon.svg'
import { setTheme, useTheme } from '../../lib/theme'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './ThemeToggle.module.css'

/**
 * "tema keçidi" — desktop: sun/moon pill (the active option sits on a surface circle);
 * mobile: one icon button that shows the theme you switch to (moon in light, sun in dark).
 */
/** `compact`: only the one-icon button, at every width (the folded cabinet sidebar). */
export function ThemeToggle({ compact }: { compact?: boolean } = {}) {
  const theme = useTheme()
  const isDark = theme === 'dark'

  if (compact)
    return (
      <button
        type="button"
        aria-label={isDark ? 'Açıq temaya keç' : 'Tünd temaya keç'}
        className={s.compact}
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
      >
        <MaskIcon src={isDark ? sun : moon} size={20} />
      </button>
    )

  return (
    <>
      <div role="group" aria-label="Tema" className={s.pill}>
        <button
          type="button"
          aria-pressed={!isDark}
          aria-label="Açıq tema"
          className={s.option}
          onClick={() => setTheme('light')}
        >
          <MaskIcon src={sun} size={20} />
        </button>
        <button
          type="button"
          aria-pressed={isDark}
          aria-label="Tünd tema"
          className={s.option}
          onClick={() => setTheme('dark')}
        >
          <MaskIcon src={moon} size={20} />
        </button>
      </div>
      <button
        type="button"
        aria-label={isDark ? 'Açıq temaya keç' : 'Tünd temaya keç'}
        className={s.mobile}
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
      >
        <MaskIcon src={isDark ? sun : moon} size={20} />
      </button>
    </>
  )
}
