import arrowRight from '../../../assets/icons/arrow-right.svg'
import chevronRight from '../../../assets/icons/chevron-right.svg'
import plus from '../../../assets/v2/plus.svg'
import { Button } from '../../../components/Button/Button'
import { IllustrationBadge } from '../../../components/IllustrationBadge/IllustrationBadge'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { TextButton } from '../../../components/TextButton/TextButton'
import { emergencyNumbers, insuranceOffer, insurances, notifications } from '../../../data/cabinet'
import { CabinetCard, CardRow } from '../CabinetCard/CabinetCard'
import { notificationsHref } from '../../../data/notifications'
import { useCardLoad } from '../../../lib/useCardLoad'
import s from './Widgets.module.css'

/*
 * Blocks adapted from the mygov mobile app (Figma section 386:10562) to the cabinet's
 * white-card language: the app's white-alpha panels become CabinetCard, list items become CardRow.
 */

/** Bildirişlər — `.notifications`: dialog illustration, message, optional action button. */
export function Notifications() {
  const load = useCardLoad('bildirisler')
  return (
    <CabinetCard
      load={load}
      skeletonRows={notifications.length}
      wide
      id="kabinet-bildirisler"
      title="Bildirişlər"
      action={
        <TextButton href={notificationsHref} iconRight={arrowRight}>
          Hamısı
        </TextButton>
      }
    >
      {notifications.map((item) => (
        <CardRow
          key={item.id}
          variant="message"
          leading={<IllustrationBadge layers={[item.illustration]} />}
          title={item.text}
          meta={item.meta}
          trailing={
            item.action && (
              <Button href={item.action.href} size="small">
                {item.action.label}
              </Button>
            )
          }
        />
      ))}
    </CabinetCard>
  )
}

/** Sığortalarınız — `.widgets / inshurance`: policies with a solid status lozenge, life-insurance offer at the bottom. */
export function Insurances() {
  const load = useCardLoad('sigortalar')
  return (
    <CabinetCard
      load={load}
      skeletonRows={insurances.length}
      id="kabinet-sigortalar"
      framed
      title="Sığortalarınız"
      action={
        <TextButton href="#" iconLeft={plus}>
          Yeni sığorta
        </TextButton>
      }
      footerFlush
      footer={
        <div className={s.offer}>
          <p className={s.offerText}>{insuranceOffer.text}</p>
          <Button href={insuranceOffer.href} size="small" variant="contrast">
            {insuranceOffer.action}
          </Button>
          <span className={s.offerImage} aria-hidden="true">
            <img src={insuranceOffer.image} alt="" style={insuranceOffer.imageCrop} />
          </span>
        </div>
      }
    >
      {insurances.map((item) => (
        <CardRow
          key={item.id}
          href={item.href}
          leading={<IllustrationBadge layers={item.layers} background={item.tint} />}
          title={item.title}
          meta={item.meta}
          trailing={<Lozenge type={item.statusType}>{item.status}</Lozenge>}
        />
      ))}
    </CabinetCard>
  )
}

/** Fövqəladə nömrələr — `.widgets / urgent phones`: pill rows that dial the number. */
export function EmergencyNumbers() {
  return (
    <CabinetCard id="kabinet-fovqelade" title="Fövqəladə nömrələr" list="stack" framed>
      {emergencyNumbers.map(({ number, name }) => (
        <CardRow
          key={number}
          href={`tel:${number}`}
          title={name}
          trailing={
            <span className={s.phoneTrailing} aria-label={`${number} nömrəsinə zəng et`}>
              <span className={s.number}>{number}</span>
              <MaskIcon src={chevronRight} size={20} className={s.chevron} />
            </span>
          }
        />
      ))}
    </CabinetCard>
  )
}
