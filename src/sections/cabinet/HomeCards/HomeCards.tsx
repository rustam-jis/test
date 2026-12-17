import { useState } from 'react'
import arrowRight from '../../../assets/icons/arrow-right.svg'
import chevronDown from '../../../assets/icons/chevron-down.svg'
import chevronRight from '../../../assets/icons/chevron-right.svg'
import iconCar from '../../../assets/cabinet/icons/car-24.svg'
import iconHouse from '../../../assets/cabinet/icons/house-24.svg'
import iconPackage from '../../../assets/cabinet/icons/package-24.svg'
import { Button } from '../../../components/Button/Button'
import { IconBig } from '../../../components/IconBig/IconBig'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { TextButton } from '../../../components/TextButton/TextButton'
import { formatManat } from '../../../data/cabinet'
import { customs, employment, familyServices, homeCards, homeVehicles, VISIBLE_VEHICLES } from '../../../data/cabinetHome'
import { homes, largeCategories, type HubStatus } from '../../../data/categoryHub'
import { cabinetBase } from '../../../lib/cabinetPath'
import { cx } from '../../../lib/cx'
import { CardRow } from '../CabinetCard/CabinetCard'
import { Facts, HubCard, Plate, PlateTitle } from '../CategoryHub/HubCard'
import { BillList, HiddenAmount, MemberList, Meter, PoliceLink, unpaidBills, useBillSelection } from '../CategoryHub/Parts'
import s from './HomeCards.module.css'

/* ── Ortaq hissələr ───────────────────────────────────── */

/** End of an object row: its state and the arrow to its page. */
function RowStatus({ status }: { status: HubStatus }) {
  return (
    <>
      <Lozenge type={status.type}>{status.label}</Lozenge>
      <MaskIcon src={chevronRight} size={20} className={s.chevron} />
    </>
  )
}

/** Nothing here yet — shown in place of the list. */
function Empty({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className={s.empty}>
      <IconBig src={icon} />
      <p className={s.emptyTitle}>{title}</p>
      <p className={s.emptyText}>{text}</p>
    </div>
  )
}

/* ── Ailə ─────────────────────────────────────────────── */

/** The relatives, and the two services for the whole family. */
function FamilyCard() {
  const { id, name, subtitle, href } = largeCategories.find((category) => category.id === 'aile')!
  return (
    <HubCard category={{ id, name, subtitle, href }}>
      <div className={s.family}>
        <MemberList />
        <ul className={cx(s.rows, s.links)}>
          {familyServices.map((service) => (
            <li key={service.label}>
              <a href={service.href} className={s.link}>
                <MaskIcon src={service.icon} size={20} className={s.linkIcon} />
                <span className={s.linkLabel}>{service.label}</span>
                <MaskIcon src={chevronRight} size={20} className={s.chevron} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </HubCard>
  )
}

/* ── Nəqliyyat ────────────────────────────────────────── */

/** 0 cars — an invitation; 1 — its dates as well; 2 — a list; more — the rest behind "Daha N avtomobil". */
function TransportCard() {
  const [all, setAll] = useState(false)
  const shown = all ? homeVehicles : homeVehicles.slice(0, VISIBLE_VEHICLES)
  const hidden = homeVehicles.length - VISIBLE_VEHICLES
  const dates = homeVehicles.length === 1 ? homeVehicles[0].facts.filter((fact) => !fact.copy) : []
  return (
    <HubCard
      category={homeCards.transport}
      action={
        <Button href="#" variant="secondary">
          {homeVehicles.length ? 'Etibarnamə ver' : 'Avtomobil qeydiyyatı'}
        </Button>
      }
    >
      {homeVehicles.length ? (
        <div>
          <ul id="neqliyyat-siyahi" className={s.rows}>
            {shown.map((car) => (
              <CardRow
                key={car.id}
                href="#"
                leading={<IconBig src={iconCar} />}
                title={car.plate}
                meta={`${car.brand} ${car.model}`}
                trailing={<RowStatus status={car.alert ?? car.status} />}
              />
            ))}
          </ul>
          {hidden > 0 && (
            <button type="button" aria-expanded={all} aria-controls="neqliyyat-siyahi" className={s.more} onClick={() => setAll((v) => !v)}>
              {all ? 'Daha az göstər' : `Daha ${hidden} avtomobil`}
              <MaskIcon src={chevronDown} size={20} className={cx(s.toggle, all && s.toggleOpen)} />
            </button>
          )}
        </div>
      ) : (
        <Empty icon={iconCar} title="Adınıza avtomobil yoxdur" text="Qeydiyyata alınan avtomobil burada görünəcək" />
      )}
      {dates.length > 0 && (
        <Plate className={s.dates}>
          <Facts facts={dates} />
        </Plate>
      )}
      <PoliceLink />
    </HubCard>
  )
}

/* ── Məşğulluq ────────────────────────────────────────── */

/** Workplaces for someone who works, the pension for a pensioner. */
function WorkCard() {
  return (
    <HubCard
      category={homeCards.work}
      action={
        <Button href="#" variant="secondary">
          {employment.kind === 'worker' ? 'İş yeri arayışı al' : 'Pensiya arayışı al'}
        </Button>
      }
    >
      <div className={s.plates}>
        {employment.kind === 'worker' ? (
          <>
            {employment.places.map((place) => (
              <Plate key={place.id}>
                <PlateTitle title={place.employer} meta={place.position} status={place.status} />
              </Plate>
            ))}
            <HiddenAmount label="Fərdi şəxsi hesab" {...employment.account} />
          </>
        ) : (
          <>
            <Plate>
              <PlateTitle
                title={employment.pension.name}
                meta={`Növbəti ödəniş: ${employment.pension.nextPayment}`}
                status={employment.pension.status}
              />
            </Plate>
            <HiddenAmount label="Aylıq pensiya" amount={employment.pension.amount} href={employment.pension.href} />
          </>
        )}
      </div>
    </HubCard>
  )
}

/* ── Əmlak və kommunal ────────────────────────────────── */

/** The homes with what is due; a home opens to its bills. The button pays every ticked bill, in all homes. */
function PropertyCard() {
  const [open, setOpen] = useState<string | null>(null)
  const selection = useBillSelection()
  const total = selection.total(homes)
  return (
    <HubCard
      category={homeCards.property}
      action={
        <Button href="#" disabled={total === 0}>
          {total === 0 ? 'Hesab seçin' : `Ödə · ${formatManat(total)}`}
        </Button>
      }
    >
      <ul className={s.rows}>
        {homes.map((home) => {
          const unpaid = unpaidBills(home)
          const expanded = home.id === open
          return (
            <CardRow
              key={home.id}
              leading={<IconBig src={iconHouse} />}
              title={home.label}
              meta={`${home.address} · ${unpaid.length ? `${unpaid.length}\u00a0hesab` : 'borc yoxdur'}`}
              trailing={
                <>
                  {unpaid.length > 0 && (
                    <span className={s.amount}>{formatManat(unpaid.reduce((sum, bill) => sum + bill.amount, 0))}</span>
                  )}
                  <MaskIcon src={chevronDown} size={20} className={cx(s.chevron, s.toggle, expanded && s.toggleOpen)} />
                </>
              }
              expandable={{
                panelId: `unvan-${home.id}`,
                open: expanded,
                onToggle: () => setOpen(expanded ? null : home.id),
                panel: <BillList home={home} selection={selection} className={s.bills} />,
              }}
            />
          )
        })}
      </ul>
    </HubCard>
  )
}

/* ── Gömrük ───────────────────────────────────────────── */

/** Full width: what is left of the monthly duty-free limit, and the parcels on their way. */
function CustomsCard() {
  const { limit, used, renewsOn, parcels } = customs
  return (
    <HubCard
      category={homeCards.customs}
      className={s.wide}
      action={
        <Button href="#" variant="secondary">
          Bağlama bəyan et
        </Button>
      }
    >
      <div className={cx(s.customs, parcels.length === 0 && s.customsEmpty)}>
        <Plate className={s.limit}>
          <div>
            <p className={s.limitLabel}>Aylıq limitdən qalıb</p>
            <p className={s.limitLeft}>{Math.max(limit - used, 0)} $</p>
          </div>
          <div className={s.limitUse}>
            <Meter value={used} max={limit} />
            <p className={s.limitNote}>
              <span>
                İstifadə edilib: {used} $ / {limit} $
              </span>
              <span>{renewsOn}-də yenilənir</span>
            </p>
          </div>
        </Plate>
        {parcels.length ? (
          <ul className={s.rows}>
            {parcels.map((parcel) => (
              <CardRow
                key={parcel.id}
                href={parcel.href}
                leading={<IconBig src={iconPackage} />}
                title={parcel.shop}
                meta={`${parcel.price} $ · ${parcel.items} məhsul`}
                trailing={<RowStatus status={parcel.status} />}
              />
            ))}
          </ul>
        ) : (
          <Empty icon={iconPackage} title="Yolda bağlamanız yoxdur" text="Adınıza gələn bağlama burada görünəcək" />
        )}
      </div>
    </HubCard>
  )
}

/** Əsas məlumatlarım — the citizen's own family, cars, work, homes and parcels on Ana səhifə (Figma 451:7386). */
export function HomeCards() {
  return (
    <section aria-labelledby="kabinet-esas-melumatlar">
      <div className={s.header}>
        <h2 id="kabinet-esas-melumatlar" className={s.title}>
          Əsas məlumatlarım
        </h2>
        <TextButton href={`${cabinetBase}/xidmetler`} iconRight={arrowRight}>
          Bütün xidmətlər
        </TextButton>
      </div>
      <div className={s.grid}>
        <FamilyCard />
        <TransportCard />
        <WorkCard />
        <PropertyCard />
        <CustomsCard />
      </div>
    </section>
  )
}
