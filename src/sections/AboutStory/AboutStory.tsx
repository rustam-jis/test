import { Fragment, useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react'
import close from '../../assets/icons/close.svg'
import sparkles from '../../assets/icons/sparkles-18.svg'
import wordmark from '../../assets/logos/mygov-wordmark.svg'
import pill from '../../components/AboutLauncher/AboutPill.module.css'
import { MaskIcon } from '../../components/MaskIcon/MaskIcon'
import {
  actions,
  agencyTotal,
  goneWords,
  lifeStages,
  oldStops,
  serviceTotal,
  supportChannels,
  supportChat,
} from '../../data/aboutStory'
import { cx } from '../../lib/cx'
import s from './AboutStory.module.css'
import { ApplyCard, PayCard, SearchCard, TrackCard } from './ActionCards'
import { startStage } from './stage'
import { chat, DURATION, text } from './timeline'

/** Kit icon `log-in` in two parts, so the arrow can walk through the door. */
function LogInIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
      <path d="M16.6667 15.8333V4.16667C16.6667 3.94565 16.5788 3.73375 16.4225 3.57747C16.2662 3.42119 16.0543 3.33333 15.8333 3.33333H12.5C12.0398 3.33333 11.6667 2.96024 11.6667 2.5C11.6667 2.03976 12.0398 1.66667 12.5 1.66667H15.8333C16.4964 1.66667 17.1321 1.93025 17.6009 2.39909C18.0698 2.86793 18.3333 3.50363 18.3333 4.16667V15.8333C18.3333 16.4964 18.0698 17.1321 17.6009 17.6009C17.1321 18.0698 16.4964 18.3333 15.8333 18.3333H12.5C12.0398 18.3333 11.6667 17.9602 11.6667 17.5C11.6667 17.0398 12.0398 16.6667 12.5 16.6667H15.8333C16.0543 16.6667 16.2662 16.5788 16.4225 16.4225C16.5788 16.2662 16.6667 16.0543 16.6667 15.8333Z" />
      <path className={s.signInArrow} d="M7.74414 5.24414C8.06958 4.9187 8.59709 4.9187 8.92253 5.24414L13.0892 9.41081C13.4146 9.73624 13.4146 10.2638 13.0892 10.5892L8.92253 14.7559C8.59709 15.0813 8.06958 15.0813 7.74414 14.7559C7.4187 14.4304 7.4187 13.9029 7.74414 13.5775L10.4883 10.8333H2.5C2.03976 10.8333 1.66667 10.4602 1.66667 10C1.66667 9.53976 2.03976 9.16667 2.5 9.16667H10.4883L7.74414 6.42253C7.4187 6.09709 7.4187 5.56958 7.74414 5.24414Z" />
    </svg>
  )
}

type Point = { x: number; y: number }

type AboutStoryProps = {
  /** Centre of the launcher's dot: the page grows out of it. Null = opened by its link, no reveal. */
  origin: Point | null
  /** True → play the exit, then call `onClosed`. */
  closing: boolean
  /** Where the page shrinks to. */
  home: () => Point
  onExit: () => void
  onClosed: () => void
}

/** Splits a line so the stage can bring its words in one by one. */
function Words({ children }: { children: string }) {
  return children.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span data-word className={s.word}>
        {word}
      </span>
    </Fragment>
  ))
}

const during = ([from, to]: readonly number[]) => ({ 'data-in': from, 'data-out': to })
const cards = { search: SearchCard, apply: ApplyCard, pay: PayCard, track: TrackCard }
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * "mygov nədir?" — a full-screen story told by scrolling. Nothing in it can be clicked except the button that
 * leaves and, once the last scene is reached, "Daxil ol" beside it.
 * The blue dot of the logo carries the whole story (see `stage.ts`); scene times are in `timeline.ts`,
 * copy in `data/aboutStory.ts`. With reduced motion the same content is a plain, still page.
 */
export function AboutStory({ origin, closing, home, onExit, onClosed }: AboutStoryProps) {
  const root = useRef<HTMLDivElement>(null)
  const page = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const exit = useRef<HTMLButtonElement>(null)
  const still = useRef(reducedMotion()).current

  useLayoutEffect(() => {
    // The scroller, not the button: the arrow keys and space should scroll the story
    scroller.current!.focus({ preventScroll: true })
    if (still) return
    return startStage({
      scroller: scroller.current!,
      stage: stage.current!,
      canvas: canvas.current!,
      exit: exit.current!,
    })
  }, [still])

  // The dot of the launcher opens into the page: a blue wave first, the page right behind it
  useLayoutEffect(() => {
    if (!origin) return
    if (still) {
      const fade = root.current!.animate({ opacity: [0, 1] }, 200)
      return () => fade.cancel()
    }
    const radius = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y))
    const at = `at ${origin.x}px ${origin.y}px`
    const clipPath = [`circle(6px ${at})`, `circle(${radius}px ${at})`]
    const easing = 'cubic-bezier(0.65, 0, 0.2, 1)'
    const wave = root.current!.animate({ clipPath }, { duration: 850, easing })
    const inside = page.current!.animate({ clipPath }, { duration: 850, delay: 130, easing, fill: 'backwards' })
    return () => {
      wave.cancel()
      inside.cancel()
    }
  }, [origin, still])

  const closed = useRef(onClosed)
  closed.current = onClosed
  useEffect(() => {
    if (!closing) return
    const { x, y } = home()
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const at = `at ${x}px ${y}px`
    const easing = 'cubic-bezier(0.7, 0, 0.25, 1)'
    const clipPath = [`circle(${radius}px ${at})`, `circle(0px ${at})`]
    const animations = still
      ? [root.current!.animate({ opacity: [1, 0] }, { duration: 200, fill: 'forwards' })]
      : [
          page.current!.animate({ clipPath }, { duration: 600, easing, fill: 'forwards' }),
          root.current!.animate({ clipPath }, { duration: 600, delay: 110, easing, fill: 'both' }),
        ]
    let cancelled = false
    Promise.all(animations.map((animation) => animation.finished)).then(
      () => !cancelled && closed.current(),
      () => {},
    )
    return () => {
      cancelled = true
      animations.forEach((animation) => animation.cancel())
    }
  }, [closing, home, still])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onExit()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onExit])

  return (
    <div ref={root} role="dialog" aria-modal="true" aria-labelledby="about-title" className={cx(s.root, !still && s.live)}>
      <div ref={page} className={s.page}>
        <div ref={scroller} tabIndex={-1} className={s.scroller}>
          <div className={s.track} style={{ '--duration': DURATION } as CSSProperties}>
            <div ref={stage} className={s.stage}>
              <canvas ref={canvas} aria-hidden="true" className={s.canvas} />

              <section className={cx(s.scene, s.intro)}>
                <h1 id="about-title" className={s.hero}>
                  <span data-enter className={s.logo}>
                    <span className="visually-hidden">mygov</span>
                    <span
                      aria-hidden="true"
                      className={cx('mask-icon', s.wordmark)}
                      style={{ '--icon': `url("${wordmark}")` } as CSSProperties}
                    />
                    <span aria-hidden="true" data-anchor="logo" className={s.logoDot} />
                  </span>{' '}
                  <span data-enter className={s.heroWord}>
                    nədir?
                  </span>
                </h1>
                <p data-enter className={s.lead}>
                  Hər şey bir nöqtədən başlayır.
                </p>
                <p data-hint className={s.hint}>
                  <span aria-hidden="true" className={s.hintTrack} />
                  Aşağı sürüşdürün
                </p>
              </section>

              <section className={s.scene}>
                <h2 {...during(text.before)} className={s.heading}>
                  <Words>Əvvəllər hər iş üçün ayrı ünvan var idi.</Words>
                </h2>
                <div aria-hidden="true" className={s.stops}>
                  {oldStops.map(({ label, desktop, phone }) => (
                    <span
                      key={label}
                      data-stop
                      className={s.stop}
                      style={{ '--x': desktop[0], '--y': desktop[1], '--px': phone[0], '--py': phone[1] } as CSSProperties}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </section>

              <section className={s.scene}>
                <h2 {...during(text.agencies)} className={s.heading}>
                  <Words>İndi hamısı bir nöqtədədir.</Words>
                </h2>
                <p data-figure className={s.figure}>
                  <span className="visually-hidden">{agencyTotal} dövlət qurumu</span>
                  <span aria-hidden="true" data-number className={s.number}>
                    {agencyTotal}
                  </span>
                  <span aria-hidden="true" data-label className={s.label}>
                    dövlət qurumu
                  </span>
                </p>
              </section>

              <section className={s.scene}>
                <h2 {...during(text.services)} className={s.heading}>
                  <Words>Arayışdan ödənişə, vəsiqədən pensiyaya.</Words>
                </h2>
                <p data-figure className={s.figure}>
                  <span className="visually-hidden">{serviceTotal}-dan çox xidmət</span>
                  <span aria-hidden="true" data-number className={s.number}>
                    {serviceTotal}+
                  </span>
                  <span aria-hidden="true" data-label className={s.label}>
                    xidmət
                  </span>
                </p>
              </section>

              <section className={s.scene}>
                <h2 {...during(text.life)} className={s.heading}>
                  <Words>Həyatınızın hər anında yanınızda.</Words>
                </h2>
                <p data-age aria-hidden="true" className={s.age}>
                  <span data-age-number>0</span> yaş
                </p>
                <ol className={s.life}>
                  {lifeStages.map(({ age, title, text: line, image }) => (
                    <li key={title} data-life>
                      <span className="visually-hidden">{age} yaş. </span>
                      {still && <img src={image} alt="" width={96} height={96} />}
                      <p className={s.lifeTitle}>{title}</p>
                      <p className={s.lifeText}>{line}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className={cx(s.scene, s.actions)}>
                <div className={s.verbs}>
                  <h2 {...during(text.actions)} className={s.verbsLead}>
                    <Words>mygov ilə siz</Words>
                  </h2>
                  <ul className={s.verbList}>
                    {actions.map(({ id, verb }) => (
                      <li key={id} data-verb>
                        <span data-bullet aria-hidden="true" className={s.bullet} />
                        {verb}
                      </li>
                    ))}
                  </ul>
                </div>
                <ul className={s.cards}>
                  {actions.map(({ id, text: line }) => {
                    const Card = cards[id]
                    return (
                      <li key={id} data-card>
                        <div aria-hidden="true" className={s.card}>
                          <Card />
                        </div>
                        <p className={s.cardText}>{line}</p>
                      </li>
                    )
                  })}
                </ul>
              </section>

              <section className={cx(s.scene, s.gone)}>
                <h2 {...during(text.gone)} className={s.goneLead}>
                  <Words>Bunlar keçmişdə qalır</Words>
                </h2>
                <ul className={s.goneList}>
                  {goneWords.map((word) => (
                    <li key={word} data-gone>
                      <s>{word}</s>
                      <span data-strike aria-hidden="true" className={s.strike} />
                    </li>
                  ))}
                </ul>
              </section>

              <section className={cx(s.scene, s.time)}>
                <p {...during(text.time)} className={s.statement}>
                  <Words>Vaxt isə sizə</Words>{' '}
                  <span className={s.nowrap}>
                    <span data-word className={s.word}>
                      qalır
                    </span>
                    <span className="visually-hidden">.</span>
                    <span data-anchor="period" aria-hidden="true" className={s.period} />
                  </span>
                </p>
              </section>

              <section className={cx(s.scene, s.support)}>
                <h2 {...during(text.support)} className={s.heading}>
                  <Words>Sual yarananda tək qalmırsınız.</Words>
                </h2>
                <div className={s.chat}>
                  <p data-question className={s.question}>
                    {supportChat.question}
                  </p>
                  <div className={s.reply}>
                    <span data-anchor="avatar" aria-hidden="true" className={s.avatar}>
                      <span data-avatar-icon className={s.avatarIcon}>
                        <MaskIcon src={sparkles} size={18} />
                      </span>
                    </span>
                    <div className={s.bubbles}>
                      <span data-typing aria-hidden="true" className={s.typing} />
                      <p data-answer className={s.answer}>
                        {supportChat.answer}
                      </p>
                    </div>
                  </div>
                </div>
                <ul {...during([chat.channels - 0.12, text.support[1]])} className={s.channels}>
                  {supportChannels.map((channel) => (
                    <li key={channel} data-word>
                      {channel}
                    </li>
                  ))}
                </ul>
              </section>

              <section className={cx(s.scene, s.finale)}>
                <h2 {...during(text.finale)} className={s.statement}>
                  <Words>İndi növbə sizindir</Words>
                </h2>
                <p {...during([text.finale[0] + 0.1, text.finale[1]])} className={s.finaleText}>
                  Bütün dövlət xidmətləri bir nöqtədə sizi gözləyir.
                </p>
                {/* The slot is where the exit button lands; "Daxil ol" stands beside it */}
                <div className={s.finaleActions}>
                  <span data-anchor="exit" aria-hidden="true" className={s.exitSlot} />
                  <a href="/kabinet" data-sign-in className={s.signIn}>
                    <span className={s.signInEye}>
                      <LogInIcon />
                    </span>
                    Daxil ol
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>

        <button ref={exit} type="button" aria-label="Bağla, sayta qayıt" onClick={onExit} className={cx(pill.pill, pill.exit)}>
          <span className={pill.eye}>
            <MaskIcon src={close} size={16} />
          </span>
          <span className={pill.labels}>
            <span className={pill.rest}>Bağla</span>
            <span className={pill.last}>Sayta qayıt</span>
          </span>
        </button>
      </div>
    </div>
  )
}
