import cloudOff from '../../assets/cabinet/icons/cloud-off-24.svg'
import refresh from '../../assets/cabinet/icons/refresh-cw.svg'
import { cx } from '../../lib/cx'
import button from '../Button/Button.module.css'
import { IconBig } from '../IconBig/IconBig'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './LoadError.module.css'

type LoadErrorProps = {
  /** What did not load, for screen readers: several cards can fail at once. */
  subject: string
  onRetry: () => void
  title?: string
  note?: string
  /** `wide`: text on the left, the button on the right (full-width cards; stacked on phones). */
  layout?: 'stack' | 'wide'
}

/** The agency did not answer (Figma `kabinet / yüklənmə xətası`). "Yenilə" loads this one card again. */
export function LoadError({ subject, onRetry, title = 'Məlumat yüklənmədi', note = 'Qurum hazırda cavab vermir, bir azdan yeniləyin', layout = 'stack' }: LoadErrorProps) {
  return (
    <div className={cx(s.error, layout === 'wide' && s.wide)}>
      <IconBig src={cloudOff} />
      <div className={s.text}>
        <p className={s.title}>{title}</p>
        <p className={s.note}>{note}</p>
      </div>
      <button
        type="button"
        className={cx(button.button, button.secondary)}
        onClick={(e) => {
          // The button goes away: keep the keyboard on its card
          e.currentTarget.closest<HTMLElement>('[data-load-card]')?.focus({ preventScroll: true })
          onRetry()
        }}
      >
        <MaskIcon src={refresh} size={20} />
        <span>
          Yenilə<span className="visually-hidden">: {subject}</span>
        </span>
      </button>
    </div>
  )
}
