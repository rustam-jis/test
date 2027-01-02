import { useEffect, useState } from 'react'
import check from '../../../assets/cabinet/icons/check-20.svg'
import star from '../../../assets/cabinet/icons/star-28.svg'
import starSolid from '../../../assets/cabinet/icons/star-solid-28.svg'
import illustration from '../../../assets/cabinet/illustrations/dialog-success.png'
import { Button } from '../../../components/Button/Button'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { cx } from '../../../lib/cx'
import { Sheet } from '../Payments/Sheet'
import s from './Rating.module.css'

const marks = [1, 2, 3, 4, 5]
const TOAST_FOR = 4000

/** Asked once, over the finished order (Figma `arayış_hazırdır`, `arayış_hazırdır_qiymətləndirmə`); a comment is asked for only after a star. Demo: nothing is sent. */
export function RatingDialog() {
  const [open, setOpen] = useState(true)
  const [mark, setMark] = useState(0)
  const [comment, setComment] = useState('')
  const [thanks, setThanks] = useState(false)

  useEffect(() => {
    if (!thanks) return
    const timer = window.setTimeout(() => setThanks(false), TOAST_FOR)
    return () => window.clearTimeout(timer)
  }, [thanks])

  return (
    <>
      <Sheet narrow open={open} label="arayis-qiymet" onClose={() => setOpen(false)} className={s.dialog}>
        <form
          className={s.form}
          onSubmit={(e) => {
            e.preventDefault()
            if (!mark) return
            setOpen(false)
            setThanks(true)
          }}
        >
          <img src={illustration} alt="" width={72} height={72} className={s.art} />
          <h2 id="arayis-qiymet" className={s.title}>
            Arayışınız hazırdır
          </h2>
          <div className={s.content}>
            <fieldset className={s.plate}>
              <legend className={s.question}>Rəyiniz bizim üçün önəmlidir. Xidməti qiymətləndirin.</legend>
              <div className={s.stars}>
                {marks.map((value) => (
                  <label key={value} className={cx(s.star, value <= mark && s.chosen)}>
                    <input type="radio" name="qiymet" value={value} checked={value === mark} className="visually-hidden" onChange={() => setMark(value)} />
                    <span className="visually-hidden">{value} ulduz</span>
                    <MaskIcon src={value <= mark ? starSolid : star} size={28} />
                  </label>
                ))}
              </div>
            </fieldset>
            {mark > 0 && (
              <textarea
                className={s.comment}
                aria-label="Qeydlərinizi və ya təklifinizi qeyd edin"
                placeholder="Qeydlərinizi və ya təklifinizi qeyd edin"
                maxLength={500}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            )}
          </div>
          <div className={s.actions}>
            {mark > 0 ? (
              <Button key="gonder" type="submit" size="large">
                Göndər
              </Button>
            ) : (
              <button key="bagla" type="button" className={s.close} onClick={() => setOpen(false)}>
                Bağla
              </button>
            )}
          </div>
        </form>
      </Sheet>
      <div role="status" className={s.toastPlace}>
        {thanks && (
          <p className={s.toast}>
            <MaskIcon src={check} size={20} />
            Rəyiniz uğurla göndərildi
          </p>
        )}
      </div>
    </>
  )
}
