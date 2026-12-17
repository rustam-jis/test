import { useRef, type PointerEvent } from 'react'
import dialogSign from '../../assets/cabinet/illustrations/dialog-sign.png'
import notariat from '../../assets/categories/notariat.png'
import chevronRight from '../../assets/icons/chevron-right.svg'
import { Button } from '../../components/Button/Button'
import { cx } from '../../lib/cx'
import s from './SignInPromo.module.css'

/** Two of the site's own 3D objects: the documents and a signed application. Place, size and tilt are in the CSS. */
const objects = [
  { name: 'documents', src: notariat },
  { name: 'application', src: dialogSign },
] as const

/**
 * Home V-6 · sign-in CTA: a blue banner with a white headline and one black button. Two 3D objects sit in opposite
 * corners, cut off by the edges, and drift slightly with the pointer. Kept to two on purpose: more, or brighter,
 * looked like a cartoon. They are decoration: the text says the same.
 */
export function SignInPromo() {
  const panel = useRef<HTMLDivElement>(null)

  /** Pointer position over the banner, −1…1 from its centre. */
  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--px', (((event.clientX - left) / width) * 2 - 1).toFixed(3))
    event.currentTarget.style.setProperty('--py', (((event.clientY - top) / height) * 2 - 1).toFixed(3))
  }
  const release = () => {
    panel.current?.style.removeProperty('--px')
    panel.current?.style.removeProperty('--py')
  }

  return (
    <section className={s.section} aria-labelledby="sign-in-title">
      <div data-fade ref={panel} className={s.panel} onPointerMove={follow} onPointerLeave={release}>
        <div aria-hidden="true" className={s.scene}>
          {objects.map(({ name, src }) => (
            <span key={name} className={cx(s.object, s[name])}>
              <img src={src} alt="" loading="lazy" draggable={false} />
            </span>
          ))}
        </div>

        <div className={s.content}>
          <h2 id="sign-in-title" className={s.title}>
            Hesabınız sizi gözləyir
          </h2>
          <p className={s.subtitle}>
            Daxil olun: sənədləriniz, borclarınız və müraciətləriniz bir baxışda qarşınızda olsun.
          </p>
          <Button href="/kabinet" size="large" variant="black" iconRight={chevronRight} className={s.cta}>
            Hesabıma daxil ol
          </Button>
        </div>
      </div>
    </section>
  )
}
