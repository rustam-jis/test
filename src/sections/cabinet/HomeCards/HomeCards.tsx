import { useState } from 'react'
import arrowRight from '../../../assets/icons/arrow-right.svg'
import chevronDown from '../../../assets/icons/chevron-down.svg'
import iconCar from '../../../assets/cabinet/icons/car-24.svg'
import iconPackage from '../../../assets/cabinet/icons/package-24.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { Button } from '../../../components/Button/Button'
import { IconBig } from '../../../components/IconBig/IconBig'
import { IllustrationBadge } from '../../../components/IllustrationBadge/IllustrationBadge'
import { ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { TextButton } from '../../../components/TextButton/TextButton'
import { formatManat } from '../../../data/cabinet'
import { categories } from '../../../data/home'
import { customs, employment, homeCards, homeVehicles, VISIBLE_VEHICLES } from '../../../data/cabinetHome'
import { familyMembers, homes, largeCategories, type HubStatus } from '../../../data/categoryHub'
import { cabinetBase } from '../../../lib/cabinetPath'
import { cx } from '../../../lib/cx'
import { HubCard, Plate, PlateTitle } from '../CategoryHub/HubCard'
import { BillList, HiddenAmount, Meter, PoliceLink, unpaidBills, useBillSelection } from '../CategoryHub/Parts'
import s from './HomeCards.module.css'

/* ── Ortaq hissələr ───────────────────────────────────── */

/** State of an object row (kit list_item trailing · lozenge + chevron). */
function RowStatus({ status }: { status: HubStatus }) {
  return <Lozenge type={status.type}>{status.label}</Lozenge>
}

/** Leading of an object row: the category's 3D illustration on its tint (kit avatar type=illustration). */
function CategoryArt({ name }: { name: string }) {
  const category = categories.find((c) => c.name === name)!
  return <IllustrationBadge layers={category.layers} background={category.tint} />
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

/** The relatives as rows (Figma 486:7850; the family services are hidden on Ana səhifə). */
function FamilyCard() {
  const { id, name, subtitle, href } = largeCategories.find((category) => category.id === 'aile')!
  return (
    <HubCard
      category={{ id, name, subtitle, href }}
      className={s.family}
      action={
        <Button href="#" variant="secondary">
          Arayış al
        </Button>
      }
    >
      <ListItems framed label="Ailə üzvləri">
        {familyMembers.map((member) => (
          <ListItem
            key={member.id}
            href="#"
            leading={<Avatar size={40} photo={member.photo} initials={member.initials} />}
            title={member.firstName}
            subtitle={member.relation}
          />
        ))}
      </ListItems>
    </HubCard>
  )
}

/* ── Nəqliyyat ────────────────────────────────────────── */

/** 0 cars — an invitation; 1–2 — a list; more — the rest behind "Daha N avtomobil". DYP under it. */
function TransportCard() {
  const [all, setAll] = useState(false)
  const shown = all ? homeVehicles : homeVehicles.slice(0, VISIBLE_VEHICLES)
  const hidden = homeVehicles.length - VISIBLE_VEHICLES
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
        <div id="neqliyyat-siyahi" className={s.frame}>
          <ListItems label="Avtomobillər">
            {shown.map((car) => (
              <ListItem
                key={car.id}
                href="#"
                leading={<CategoryArt name="Nəqliyyat" />}
                title={car.plate}
                subtitle={`${car.brand} ${car.model}`}
                status={<RowStatus status={car.alert ?? car.status} />}
              />
            ))}
          </ListItems>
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
      <PoliceLink className={cx(s.framedPlate, s.police)} />
    </HubCard>
  )
}

/* ── Məşğulluq ────────────────────────────────────────── */

/** Workplaces for someone who works, the pension for a pensioner. */
function WorkCard() {
  return (
    <HubCard
      category={homeCards.work}
      className={s.footStart}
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
              <Plate key={place.id} className={s.framedPlate}>
                <PlateTitle title={place.employer} meta={place.position} status={place.status} />
              </Plate>
            ))}
            <HiddenAmount label="Fərdi şəxsi hesab" {...employment.account} className={s.framedAmount} />
          </>
        ) : (
          <>
            <Plate className={s.framedPlate}>
              <PlateTitle
                title={employment.pension.name}
                meta={`Növbəti ödəniş: ${employment.pension.nextPayment}`}
                status={employment.pension.status}
              />
            </Plate>
            <HiddenAmount label="Aylıq pensiya" amount={employment.pension.amount} href={employment.pension.href} className={s.framedAmount} />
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
      <ListItems framed label="Ünvanlar">
        {homes.map((home) => {
          const unpaid = unpaidBills(home)
          const expanded = home.id === open
          return (
            <ListItem
              key={home.id}
              leading={<CategoryArt name="Əmlak" />}
              title={home.label}
              subtitle={`${home.address} · ${unpaid.length ? `${unpaid.length}\u00a0hesab` : 'borc yoxdur'}`}
              value={unpaid.length > 0 ? formatManat(unpaid.reduce((sum, bill) => sum + bill.amount, 0)) : undefined}
              expandable={{
                panelId: `unvan-${home.id}`,
                open: expanded,
                onToggle: () => setOpen(expanded ? null : home.id),
                panel: <BillList home={home} selection={selection} className={s.bills} />,
              }}
            />
          )
        })}
      </ListItems>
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
      className={cx(s.wide, s.footStart)}
      action={
        <Button href="#" variant="secondary">
          Bağlama bəyan et
        </Button>
      }
    >
      <div className={s.customs}>
        <Plate className={cx(s.framedPlate, s.limit)}>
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
          <ListItems framed label="Bəyannamələr">
            {parcels.map((parcel) => (
              <ListItem
                key={parcel.id}
                href={parcel.href}
                leading={<CategoryArt name="Gömrük" />}
                title={parcel.shop}
                subtitle={`${parcel.price} $ · ${parcel.items} məhsul`}
                status={<RowStatus status={parcel.status} />}
              />
            ))}
          </ListItems>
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
        <PropertyCard />
        <WorkCard />
        <CustomsCard />
      </div>
    </section>
  )
}
