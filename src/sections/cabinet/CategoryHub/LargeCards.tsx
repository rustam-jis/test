import { useState } from 'react'
import chevronRight from '../../../assets/icons/chevron-right.svg'
import { Button } from '../../../components/Button/Button'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { SegmentedControl } from '../../../components/SegmentedControl/SegmentedControl'
import { formatManat } from '../../../data/cabinet'
import { certificateHref } from '../../../data/work'
import {
  familyMembers,
  homes,
  pensionCapital,
  vehicles,
  workplaces,
  type LargeCategoryEntry,
  type LargeCategoryId,
} from '../../../data/categoryHub'
import { Facts, HubCard, HubPanels, Notice, Plate, PlateTitle } from './HubCard'
import { BillList, HiddenAmount, initialId, MemberTabs, PoliceLink, useBillSelection } from './Parts'
import s from './LargeCards.module.css'

type CardProps = { category: LargeCategoryEntry }

/* ── Ailə ─────────────────────────────────────────────── */

/** Every relative is on the card; picking one shows their notice, details and documents. */
function FamilyCard({ category }: CardProps) {
  const [selected, setSelected] = useState(() => initialId(familyMembers))
  return (
    <HubCard
      category={category}
      action={
        <Button href="#" variant="secondary">
          Ailə arayışı al
        </Button>
      }
    >
      <MemberTabs selected={selected} onSelect={setSelected} />
      <HubPanels items={familyMembers} selected={selected} idPrefix="aile">
        {(member) => (
          <>
            {member.notice && <Notice {...member.notice} />}
            <Plate className={s.fill}>
              <Facts facts={member.facts} />
              <ul className={s.links}>
                {member.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={s.link}>
                      <MaskIcon src={link.icon} size={20} className={s.linkIcon} />
                      <span className={s.linkLabel}>{link.label}</span>
                      <MaskIcon src={chevronRight} size={20} className={s.chevron} />
                    </a>
                  </li>
                ))}
              </ul>
            </Plate>
          </>
        )}
      </HubPanels>
    </HubCard>
  )
}

/* ── Nəqliyyat ────────────────────────────────────────── */

function TransportCard({ category }: CardProps) {
  const [selected, setSelected] = useState(() => initialId(vehicles))
  return (
    <HubCard
      category={category}
      action={
        <Button href="#" variant="secondary">
          Etibarnamə ver
        </Button>
      }
    >
      <SegmentedControl
        variant="card"
        label="Avtomobillər"
        idPrefix="neqliyyat"
        items={vehicles.map((car) => ({ id: car.id, label: car.plate, alert: car.notice && 'bildiriş var' }))}
        value={selected}
        onChange={setSelected}
      />
      <HubPanels items={vehicles} selected={selected} idPrefix="neqliyyat">
        {(car) => (
          <>
            {car.notice && <Notice {...car.notice} />}
            <Plate className={s.fill}>
              <PlateTitle title={car.brand} meta={car.model} status={car.status} />
              <Facts facts={car.facts} rows />
            </Plate>
          </>
        )}
      </HubPanels>
      <PoliceLink className={s.lower} />
    </HubCard>
  )
}

/* ── Məşğulluq ────────────────────────────────────────── */

function WorkCard({ category }: CardProps) {
  const [selected, setSelected] = useState(() => initialId(workplaces))
  return (
    <HubCard
      category={category}
      action={
        <Button href={certificateHref} variant="secondary">
          İş yeri arayışı al
        </Button>
      }
    >
      <SegmentedControl
        variant="card"
        label="İş yerləri"
        idPrefix="mesgulluq"
        items={workplaces.map((place) => ({ id: place.id, label: place.tab, alert: place.notice && 'bildiriş var' }))}
        value={selected}
        onChange={setSelected}
      />
      <HubPanels items={workplaces} selected={selected} idPrefix="mesgulluq">
        {(place) => (
          <>
            {place.notice && <Notice {...place.notice} />}
            <Plate className={s.fill}>
              <PlateTitle title={place.employer} meta={place.position} status={place.status} />
              <Facts facts={place.facts} />
            </Plate>
          </>
        )}
      </HubPanels>
      <HiddenAmount label="Fərdi şəxsi hesab" {...pensionCapital} className={s.lower} />
    </HubCard>
  )
}

/* ── Kommunal ─────────────────────────────────────────── */

/** Tick the bills to pay; the button shows the running total of the selected home. */
function UtilitiesCard({ category }: CardProps) {
  const [selected, setSelected] = useState(homes[0].id)
  const selection = useBillSelection()
  const total = selection.total(homes.filter((home) => home.id === selected))

  return (
    <HubCard
      category={category}
      action={
        <Button href="#" disabled={total === 0}>
          {total === 0 ? 'Hesab seçin' : `Ödə · ${formatManat(total)}`}
        </Button>
      }
    >
      <SegmentedControl
        variant="card"
        label="Ünvanlar"
        idPrefix="kommunal"
        items={homes.map(({ id, label }) => ({ id, label }))}
        value={selected}
        onChange={setSelected}
      />
      <HubPanels items={homes} selected={selected} idPrefix="kommunal">
        {(home) => (
          <>
            <BillList home={home} selection={selection} />
            <Plate className={s.lastPayment}>
              <span className={s.lastText}>
                <span className={s.lastLabel}>Son ödəniş</span>
                <span className={s.lastName}>
                  {home.lastPayment.provider} · {home.lastPayment.date}
                </span>
              </span>
              <span className={s.lastAmount}>{formatManat(home.lastPayment.amount)}</span>
            </Plate>
          </>
        )}
      </HubPanels>
    </HubCard>
  )
}

const cards: Record<LargeCategoryId, (props: CardProps) => React.JSX.Element> = {
  aile: FamilyCard,
  neqliyyat: TransportCard,
  mesgulluq: WorkCard,
  kommunal: UtilitiesCard,
}

export function LargeCard({ category }: CardProps) {
  const Card = cards[category.id]
  return <Card category={category} />
}
