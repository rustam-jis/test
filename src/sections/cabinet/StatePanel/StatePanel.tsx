import { useEffect, useRef, useState } from 'react'
import closeIcon from '../../../assets/icons/close.svg'
import settingsIcon from '../../../assets/cabinet/icons/settings.svg'
import { IconButton } from '../../../components/IconButton/IconButton'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { defaultHomeState, homeSettings, setHomeState, useHomeState } from '../../../lib/homeState'
import s from './StatePanel.module.css'

/**
 * Demo tool, not part of the product: a floating button that opens the list of card variations on Ana səhifə.
 * A choice applies at once, brings its card into view and goes into the address.
 */
export function StatePanel() {
  const [open, setOpen] = useState(false)
  const state = useHomeState()
  const launcher = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)

  useEffect(() => {
    if (open) panel.current?.focus()
  }, [open])

  const close = () => {
    setOpen(false)
    launcher.current?.focus()
  }

  const showCard = (id: string) => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.closest('article')?.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' })
  }

  const changed = homeSettings.some(({ key }) => state[key] !== defaultHomeState[key])

  return (
    <>
      <button
        ref={launcher}
        type="button"
        aria-expanded={open}
        aria-controls="kart-veziyyetleri"
        aria-label="Kartların vəziyyətləri"
        className={s.launcher}
        onClick={() => setOpen((v) => !v)}
      >
        <MaskIcon src={open ? closeIcon : settingsIcon} size={20} />
        {changed && !open && <span className={s.dot} />}
      </button>
      <section
        ref={panel}
        id="kart-veziyyetleri"
        aria-label="Kartların vəziyyətləri"
        tabIndex={-1}
        hidden={!open}
        className={s.panel}
        onKeyDown={(e) => e.key === 'Escape' && close()}
      >
        <header className={s.header}>
          <p className={s.title}>Kartların vəziyyətləri</p>
          <IconButton icon={closeIcon} label="Bağla" bg="gray" size="small" onClick={close} />
        </header>
        <div className={s.settings}>
          {homeSettings.map(({ key, label, card, options }) => (
            <fieldset key={key} className={s.setting}>
              <legend className={s.label}>{label}</legend>
              <div className={s.options}>
                {options.map((option) => (
                  <label key={option.value} className={s.option}>
                    <input
                      type="radio"
                      name={`veziyyet-${key}`}
                      value={option.value}
                      checked={state[key] === option.value}
                      className={s.input}
                      onChange={() => {
                        setHomeState({ [key]: option.value })
                        showCard(card)
                      }}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <button type="button" className={s.reset} disabled={!changed} onClick={() => setHomeState(defaultHomeState)}>
          İlkin vəziyyətə qaytar
        </button>
      </section>
    </>
  )
}
