import type { CSSProperties } from 'react'
import type { IllustrationLayer } from '../../data/home'
import { cx } from '../../lib/cx'
import s from './Avatar.module.css'

/** A `.logo / government` image crop; `patch` is the inset of the kit's #f7f7f7 cover rectangle (AYNA). */
export type LogoLayer = IllustrationLayer & { patch?: string }

type AvatarProps = {
  size: 24 | 32 | 40 | 48 | 56 | 64 | 72
  /** type=logo — government logo on surface/secondary with a 0.5px ring. */
  logo?: LogoLayer
  /** type=image — photo, cover-cropped unless `photoCrop` gives the Figma image transform. */
  photo?: string
  photoCrop?: CSSProperties
  /** type=monogram — initials, for a person without a photo. */
  initials?: string
  /** Kit logo filter `saturation −1` (Home V-2 agency ribbon). */
  grayscale?: boolean
  /** stroke/lg (3px) ring in the colour of the card behind an overlapping stack. Drawn on top, as Figma strokes are. */
  ring?: string
  className?: string
}

/** Kit `avatar` (type=logo | image | monogram). Decorative: the name always sits next to it. */
export function Avatar({ size, logo, photo, photoCrop, initials, grayscale, ring, className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cx(s.avatar, photo ? s.photo : initials ? s.monogram : s.logo, grayscale && s.grayscale, ring && s.ring, className)}
      style={{ '--avatar-size': `${size}px`, '--avatar-ring': ring } as CSSProperties}
    >
      {photo && <img src={photo} alt="" className={photoCrop ? s.image : s.cover} style={photoCrop} />}
      {!photo && initials}
      {logo && (
        <span className={s.logoBox}>
          <span className={s.crop} style={{ inset: logo.box ?? 0 }}>
            <img src={logo.src} alt="" className={s.image} style={logo.img} />
          </span>
          {logo.patch && <span className={s.patch} style={{ inset: logo.patch }} />}
        </span>
      )}
    </span>
  )
}
