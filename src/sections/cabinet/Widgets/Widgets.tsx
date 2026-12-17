import arrowRight from '../../../assets/icons/arrow-right.svg'
import chevronRight from '../../../assets/icons/chevron-right.svg'
import plus from '../../../assets/v2/plus.svg'
import building from '../../../assets/cabinet/icons/building-24.svg'
import car from '../../../assets/cabinet/icons/car-24.svg'
import { Button } from '../../../components/Button/Button'
import { IconBig } from '../../../components/IconBig/IconBig'
import { IllustrationBadge } from '../../../components/IllustrationBadge/IllustrationBadge'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { TextButton } from '../../../components/TextButton/TextButton'
import { accesses, emergencyNumbers, insuranceOffer, insurances, notifications } from '../../../data/cabinet'
import { CabinetCard, CardRow } from '../CabinetCard/CabinetCard'
import { notificationsHref } from '../../../data/notifications'
import s from './Widgets.module.css'

/*
 * Blocks adapted from the mygov mobile app (Figma section 386:10562) to the cabinet's
 * white-card language: the app's white-alpha panels become CabinetCard, list items become CardRow.
 */

/** Bildirişlər — `.notifications`: dialog illustration, message, optional action button. */
export function Notifications() {
  return (
    <CabinetCard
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
  return (
    <CabinetCard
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

const accessIcons = { building, car }

/**
 * İcazələr — who may read your data: a pending request gets a "Bax" button,
 * granted access shows an "Aktiv" lozenge and opens its details.
 */
export function Accesses() {
  const pending = accesses.filter((item) => item.status === 'pending').length
  return (
    <CabinetCard
      id="kabinet-icazeler"
      framed
      title="İcazələr"
      subtitle="Təşkilatların məlumatlarınıza müraciətləri"
      badge={pending > 0 ? <Lozenge type="warning">{pending} yeni sorğu</Lozenge> : undefined}
      action={
        <TextButton href="#" iconRight={arrowRight}>
          İdarə et
        </TextButton>
      }
    >
      {accesses.map((item) =>
        item.status === 'pending' ? (
          <CardRow
            key={item.id}
            leading={<IconBig src={accessIcons[item.icon]} />}
            title={item.name}
            meta={`${item.kind} · ${item.detail}`}
            trailing={
              <Button href={item.href} size="small">
                Bax
              </Button>
            }
          />
        ) : (
          <CardRow
            key={item.id}
            href={item.href}
            leading={<IconBig src={accessIcons[item.icon]} />}
            title={item.name}
            meta={`${item.kind} · ${item.detail}`}
            trailing={
              <>
                <Lozenge type="positive">Aktiv</Lozenge>
                <MaskIcon src={chevronRight} size={20} className={s.chevron} />
              </>
            }
          />
        ),
      )}
    </CabinetCard>
  )
}
