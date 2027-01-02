import { useState, type ReactNode } from 'react'
import arrowRight from '../../../assets/icons/arrow-right.svg'
import iconBriefcase from '../../../assets/cabinet/icons/briefcase-business-24.svg'
import iconCar from '../../../assets/cabinet/icons/car-24.svg'
import iconEye from '../../../assets/cabinet/icons/eye-24.svg'
import iconEyeOff from '../../../assets/cabinet/icons/eye-off-24.svg'
import iconHouse from '../../../assets/cabinet/icons/house-24.svg'
import iconPackage from '../../../assets/cabinet/icons/package-24.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { Button } from '../../../components/Button/Button'
import { IconBig } from '../../../components/IconBig/IconBig'
import { IllustrationBadge } from '../../../components/IllustrationBadge/IllustrationBadge'
import { CategoryItem } from '../../../components/CategoryItem/CategoryItem'
import { ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { Bar, SkeletonRows } from '../../../components/Skeleton/Skeleton'
import { TextButton } from '../../../components/TextButton/TextButton'
import { cabinetUser, formatManat } from '../../../data/cabinet'
import { categories } from '../../../data/home'
import { homeView, type HomeView } from '../../../data/cabinetHome'
import { utilitiesHref } from '../../../data/cabinetPayments'
import { certificateHref } from '../../../data/work'
import { largeCategories, smallCategories, type HubStatus } from '../../../data/categoryHub'
import { cabinetBase } from '../../../lib/cabinetPath'
import { cx } from '../../../lib/cx'
import { useHomeState } from '../../../lib/homeState'
import { useCardLoad } from '../../../lib/useCardLoad'
import { CopyButton, Facts, HubCard, Plate, PlateTitle } from '../CategoryHub/HubCard'
import { Meter, PoliceLink } from '../CategoryHub/Parts'
import s from './HomeCards.module.css'

type CardProps = { view: HomeView }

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

/** Two lines on the left and a lozenge on the right, then one more line: DYP, the workplace. */
function SkeletonPlate({ work }: { work?: boolean }) {
  return (
    <Plate className={cx(s.framedPlate, work && s.workPlate)}>
      <div aria-hidden="true" className={s.skeletonLine}>
        <div>
          <Bar width={132} height={12} line={work ? 20 : 24} />
          {work && <Bar width={180} line={20} />}
        </div>
        <Bar width={64} height={24} />
      </div>
      <div aria-hidden="true" className={work ? s.workFact : s.skeletonLine}>
        <Bar width="60%" line={20} />
      </div>
    </Plate>
  )
}

/* ── Ailə ─────────────────────────────────────────────── */

/** The relatives and the citizen, two in a row (Figma 486:7850); a lone relative gets a full row with their facts (Figma 731:9357). The family services are hidden on Ana səhifə. */
function FamilyCard({ view: { family, cards } }: CardProps) {
  const { id, name, href } = largeCategories.find((category) => category.id === 'aile')!
  const load = useCardLoad(id)
  const lone = family.length === 1
  return (
    <HubCard
      load={load}
      skeleton={<SkeletonRows rows={lone ? 2 : family.length + 1} framed grid={!lone} />}
      category={{ id, name, subtitle: cards.family.subtitle, href }}
      className={s.family}
      action={
        <Button href="#" variant="secondary">
          Arayış al
        </Button>
      }
    >
      <ListItems framed grid={!lone} label="Ailə üzvləri">
        {family.map((member) => (
          <ListItem
            key={member.id}
            href="#"
            leading={<Avatar size={40} photo={member.photo} initials={member.initials} />}
            title={member.firstName}
            subtitle={member.relation}
            chevron={false}
            details={lone && <Facts facts={member.facts} rows />}
          />
        ))}
        <ListItem
          href="#"
          leading={<Avatar size={40} photo={cabinetUser.photo} photoCrop={cabinetUser.photoCrop} />}
          title={cabinetUser.firstName}
          subtitle="Mən"
          chevron={false}
        />
      </ListItems>
    </HubCard>
  )
}

/* ── Nəqliyyat ────────────────────────────────────────── */

/** 0 cars — an invitation, otherwise all of them; only a car that needs attention has a lozenge. The plate number can be copied; a lone car also shows its texpasport facts. DYP under it. */
function TransportCard({ view: { cars, cards } }: CardProps) {
  const load = useCardLoad(cards.transport.id)
  return (
    <HubCard
      load={load}
      skeleton={
        <>
          <SkeletonRows rows={Math.max(cars.length, 1)} framed />
          <SkeletonPlate />
        </>
      }
      category={cards.transport}
      action={
        <Button href="#" variant="secondary">
          {cars.length ? 'Etibarnamə ver' : 'Avtomobil qeydiyyatı'}
        </Button>
      }
    >
      {cars.length ? (
        <ListItems framed label="Avtomobillər">
          {cars.map((car) => (
            <ListItem
              key={car.id}
              href="#"
              leading={<CategoryArt name="Nəqliyyat" />}
              title={car.plate}
              titleAfter={<CopyButton value={car.plate} label="Dövlət qeydiyyat nişanı" />}
              subtitle={`${car.brand} ${car.model}`}
              status={car.alert && <RowStatus status={car.alert} />}
              details={cars.length === 1 && car.facts.length > 0 && <Facts facts={car.facts} rows />}
            />
          ))}
        </ListItems>
      ) : (
        <Empty icon={iconCar} title="Adınıza avtomobil yoxdur" text="Qeydiyyata alınan avtomobil burada görünəcək" />
      )}
      <PoliceLink className={cx(s.framedPlate, s.police)} />
    </HubCard>
  )
}

/* ── Məşğulluq ────────────────────────────────────────── */

/** One bordered box: the workplace or the pension with its status, a divider, one fact under it (Figma 487:8430). */
function WorkPlate({ title, meta, status, children }: { title: string; meta: string; status: HubStatus; children: ReactNode }) {
  return (
    <Plate className={cx(s.framedPlate, s.workPlate)}>
      <PlateTitle title={title} meta={meta} status={status} />
      <div className={s.workFact}>{children}</div>
    </Plate>
  )
}

/** "Aylıq pensiya" — hidden until the eye is pressed. */
function PensionAmount({ amount }: { amount: number }) {
  const [visible, setVisible] = useState(false)
  return (
    <>
      <p>
        Aylıq pensiya: <span className={s.workValue}>{visible ? formatManat(amount) : <span aria-label="Məbləğ gizlidir">•••••• ₼</span>}</span>
      </p>
      <button type="button" aria-label={visible ? 'Məbləği gizlət' : 'Məbləği göstər'} className={s.eye} onClick={() => setVisible((v) => !v)}>
        <MaskIcon src={visible ? iconEyeOff : iconEye} size={16} />
      </button>
    </>
  )
}

/** Workplaces for someone who works, the pension for a pensioner, an empty state without a job. */
function WorkCard({ view: { employment, cards } }: CardProps) {
  const jobless = employment.kind === 'worker' && employment.places.length === 0
  const load = useCardLoad(cards.work.id)
  return (
    <HubCard
      load={load}
      skeleton={<SkeletonPlate work />}
      category={cards.work}
      action={
        !jobless && (
          <Button href={employment.kind === 'worker' ? certificateHref : '#'} variant="secondary">
            {employment.kind === 'worker' ? 'İş yeri arayışı al' : 'Pensiya arayışı al'}
          </Button>
        )
      }
    >
      {jobless ? (
        <Empty icon={iconBriefcase} title="İş yeriniz yoxdur" text="Rəsmiləşdirilən iş yeri burada görünəcək" />
      ) : employment.kind === 'worker' ? (
        employment.places.map((place) => (
          <WorkPlate key={place.id} title={place.employer} meta={place.position} status={place.status}>
            <p>
              Müqavilənin son tarixi: <span className={s.workValue}>{place.contractEnds}</span>
            </p>
          </WorkPlate>
        ))
      ) : (
        <WorkPlate title={employment.pension.name} meta={`Növbəti ödəniş: ${employment.pension.nextPayment}`} status={employment.pension.status}>
          <PensionAmount amount={employment.pension.amount} />
        </WorkPlate>
      )}
    </HubCard>
  )
}

/* ── Əmlak və kommunal ────────────────────────────────── */

/** The homes and how many bills wait there; the sums and the payment are on the Kommunal card (Figma 487:8599). A lone home also shows its registry extract. */
function PropertyCard({ view: { homes, cards } }: CardProps) {
  const load = useCardLoad(cards.property.id)
  const single = homes.length === 1 && homes[0].extract
  return (
    <HubCard
      load={load}
      skeleton={<SkeletonRows rows={Math.max(homes.length, 1)} framed />}
      category={cards.property}
      className={single ? undefined : s.footEnd}
      action={
        single && (
          <Button href="#" variant="secondary">
            Çıxarış al
          </Button>
        )
      }
    >
      {homes.length ? (
        <ListItems framed label="Ünvanlar">
          {homes.map((home) => (
            <ListItem
              key={home.id}
              href="#"
              leading={<CategoryArt name="Əmlak" />}
              title={home.label}
              subtitle={`${home.address} · ${home.unpaid.length ? `${home.unpaid.length}\u00a0hesab` : 'borc yoxdur'}`}
              details={single && home.extract && <Facts facts={home.extract} rows />}
            />
          ))}
        </ListItems>
      ) : (
        <Empty icon={iconHouse} title="Mənziliniz yoxdur" text="Qeydiyyata alınan əmlak burada görünəcək" />
      )}
    </HubCard>
  )
}

/* ── Gömrük ───────────────────────────────────────────── */

/** What is left of the monthly duty-free limit, and the parcels on their way. */
function CustomsCard({ view: { customs, cards } }: CardProps) {
  const { limit, used, renewsOn, parcels } = customs
  const load = useCardLoad(cards.customs.id)
  return (
    <HubCard
      load={load}
      skeleton={
        <div aria-hidden="true" className={s.plates}>
          <Plate className={cx(s.framedPlate, s.limit)}>
            <div>
              <Bar width={106} line={16} />
              <Bar width={56} height={14} line={24} />
            </div>
            <div className={s.limitUse}>
              <Bar width="100%" height={4} />
              <Bar width="70%" line={16} />
            </div>
          </Plate>
          <SkeletonRows rows={Math.max(parcels.length, 1)} framed />
        </div>
      }
      category={cards.customs}
      action={
        <Button href="#" variant="secondary">
          Bağlama bəyan et
        </Button>
      }
    >
      <div className={s.plates}>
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
                details={parcels.length === 1 && parcel.facts.length > 0 && <Facts facts={parcel.facts} rows />}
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

/* ── Kommunal ─────────────────────────────────────────── */

/** Every provider with what is due to it, all homes together. */
function UtilitiesCard({ view: { utilityDues, cards } }: CardProps) {
  const load = useCardLoad(cards.utilities.id)
  return (
    <HubCard
      load={load}
      skeleton={<SkeletonRows rows={utilityDues.length} framed />}
      category={cards.utilities}
      action={
        <Button href={utilitiesHref} variant="secondary">
          Ödəniş et
        </Button>
      }
    >
      <ListItems framed label="Təminatçılar">
        {utilityDues.map(({ id, name, kind, logo, initials, bills, amount }) => (
          <ListItem
            key={id}
            href={utilitiesHref}
            leading={<Avatar size={40} logo={logo} initials={initials} />}
            title={name}
            subtitle={bills ? `${kind} · ${bills}\u00a0hesab` : kind}
            value={amount > 0 ? formatManat(amount) : undefined}
            status={amount > 0 ? undefined : <Lozenge type="positive">Borc yoxdur</Lozenge>}
          />
        ))}
      </ListItems>
    </HubCard>
  )
}

/* ── Digər kateqoriyalar ──────────────────────────────────── */

/** The categories without a card of their own here, by id, with the name used in this row where it differs. */
const otherServices: Array<{ id: string; name?: string }> = [
  { id: 'sexsi' },
  { id: 'tehsil' },
  { id: 'herbi' },
  { id: 'miqrasiya' },
  { id: 'notariat' },
  { id: 'sosial', name: 'Sosial müdafiə' },
  { id: 'saglamliq' },
]

/** Digər kateqoriyalar — the other categories as kit `card / service` tiles in one row (Figma 620:41328). */
function OtherServices() {
  return (
    <section aria-labelledby="kabinet-diger-kateqoriyalar" className={s.others}>
      <header className={s.othersHeader}>
        <h3 id="kabinet-diger-kateqoriyalar" className={s.title}>
          Digər kateqoriyalar
        </h3>
        <TextButton href={`${cabinetBase}/xidmetler`} iconRight={arrowRight}>
          Hamısı<span className="visually-hidden">: kateqoriyalar</span>
        </TextButton>
      </header>
      <ul className={s.othersRow}>
        {otherServices.map(({ id, name }) => {
          const category = smallCategories.find((item) => item.id === id)!
          return (
            <li key={id}>
              <CategoryItem name={name ?? category.label} href={category.href} visual={{ kind: 'illustration', tint: category.tint, layers: category.layers }} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** Əsas məlumatlarım — the citizen's own family, cars, work, homes and parcels on Ana səhifə (Figma 451:7386). */
export function HomeCards() {
  const view = homeView(useHomeState())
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
        <FamilyCard view={view} />
        <TransportCard view={view} />
        <PropertyCard view={view} />
        <WorkCard view={view} />
        <CustomsCard view={view} />
        <UtilitiesCard view={view} />
      </div>
      <OtherServices />
    </section>
  )
}
