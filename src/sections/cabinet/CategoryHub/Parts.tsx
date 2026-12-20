import { useRef, useState, type KeyboardEvent } from 'react'
import chevronRight from '../../../assets/icons/chevron-right.svg'
import eye from '../../../assets/cabinet/icons/eye-24.svg'
import eyeOff from '../../../assets/cabinet/icons/eye-off-24.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { Checkbox } from '../../../components/Checkbox/Checkbox'
import { Counter } from '../../../components/Counter/Counter'
import { IconButton } from '../../../components/IconButton/IconButton'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { formatManat } from '../../../data/cabinet'
import { familyMembers, homes, trafficPolice, type Home, type UtilityBill } from '../../../data/categoryHub'
import { cx } from '../../../lib/cx'
import { nextTabIndex } from '../../../lib/tabKeys'
import { Plate } from './HubCard'
import s from './Parts.module.css'

/* Blocks shared by the detailed cards (Xidmətlər) and the short ones (Ana səhifə). */

/** Opens on the object that needs attention, otherwise on the first one. */
export const initialId = (items: Array<{ id: string; notice?: unknown }>) => (items.find((item) => item.notice) ?? items[0]).id

/** The relatives for reading only: photo, name, who they are. */
export function MemberList() {
  return (
    <ul aria-label="Ailə üzvləri" className={cx(s.members, s.membersPlate)}>
      {familyMembers.map((member) => (
        <li key={member.id} className={cx(s.member, s.memberPlain)}>
          <span className={s.face}>
            <Avatar size={56} photo={member.photo} initials={member.initials} />
          </span>
          <span className={s.memberName}>{member.firstName}</span>
          <span className={s.memberRelation}>{member.relation}</span>
        </li>
      ))}
    </ul>
  )
}

/** Every relative as a tab; the panels are `aile-panel-<id>`. */
export function MemberTabs({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const tabs = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next = nextTabIndex(e, familyMembers.findIndex((member) => member.id === selected), familyMembers.length)
    if (next < 0) return
    e.preventDefault()
    onSelect(familyMembers[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label="Ailə üzvləri" className={s.members} onKeyDown={onKeyDown}>
      {familyMembers.map((member, i) => {
        const active = member.id === selected
        return (
          <button
            key={member.id}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`aile-tab-${member.id}`}
            aria-selected={active}
            aria-controls={`aile-panel-${member.id}`}
            tabIndex={active ? 0 : -1}
            className={cx(s.member, active && s.memberActive)}
            onClick={() => onSelect(member.id)}
          >
            <span className={s.face}>
              <Avatar size={56} photo={member.photo} initials={member.initials} />
              {member.notice && <Counter value={1} className={s.faceCounter} />}
            </span>
            <span className={s.memberName}>{member.firstName}</span>
            <span className={s.memberRelation}>{member.relation}</span>
            {member.notice && <span className="visually-hidden">, 1 bildiriş</span>}
          </button>
        )
      })}
    </div>
  )
}

/** 20-tick scale: penalty points, the monthly parcel limit. Decorative — the numbers stand next to it. */
export function Meter({ value, max, ticks = 20 }: { value: number; max: number; ticks?: number }) {
  const on = Math.round((value / max) * ticks)
  return (
    <span className={s.meter} aria-hidden="true">
      {Array.from({ length: ticks }, (_, i) => (
        <span key={i} className={cx(s.tick, i < on && s.tickOn)} />
      ))}
    </span>
  )
}

/** DYP cərimələrim — the unpaid fine and the driver's penalty points. */
export function PoliceLink({ className }: { className?: string }) {
  const { points, maxPoints, unpaidFines, amount, href } = trafficPolice
  return (
    <a href={href} className={cx(s.police, className)}>
      <span className={s.policeHead}>
        <span className={s.policeTitle}>DYP cərimələrim</span>
        <Counter value={unpaidFines} />
        <Lozenge type="negative" className={s.policeAmount}>
          <span className="visually-hidden">{unpaidFines} ödənilməmiş cərimə, </span>
          {formatManat(amount)}
        </Lozenge>
        <MaskIcon src={chevronRight} size={20} className={s.chevron} />
      </span>
      <span className={s.points}>
        <span className={s.pointsLabel}>Cərimə balı</span>
        <Meter value={points} max={maxPoints} />
        <span className={s.pointsValue}>
          {points}/{maxPoints}
        </span>
      </span>
    </a>
  )
}

/** A sum that stays hidden until the citizen asks to see it. */
export function HiddenAmount({ label, amount, href, className }: { label: string; amount: number; href: string; className?: string }) {
  const [visible, setVisible] = useState(false)
  return (
    <Plate className={cx(s.amountPlate, className)}>
      <a href={href} className={s.amountText}>
        <span className={s.amountLabel}>{label}</span>
        <span className={s.amount}>
          {visible ? formatManat(amount) : <span aria-label="Məbləğ gizlidir">•••••• ₼</span>}
        </span>
      </a>
      <IconButton
        icon={visible ? eyeOff : eye}
        label={visible ? 'Məbləği gizlət' : 'Məbləği göstər'}
        size="small"
        onClick={() => setVisible((v) => !v)}
      />
    </Plate>
  )
}

/* ── Hesablar ─────────────────────────────────────────── */

export const unpaidBills = (home: Home) => home.bills.filter((bill) => bill.amount > 0)
const billKey = (home: Home, bill: UtilityBill) => `${home.id}/${bill.id}`

export type BillSelection = {
  isTicked: (home: Home, bill: UtilityBill) => boolean
  toggle: (home: Home, bill: UtilityBill, on: boolean) => void
  /** Sum of the ticked bills of these homes. */
  total: (of: Home[]) => number
}

/** Which bills go into the payment; every unpaid one is ticked at the start. */
export function useBillSelection(): BillSelection {
  const [ticked, setTicked] = useState(() => new Set(homes.flatMap((home) => unpaidBills(home).map((bill) => billKey(home, bill)))))
  const isTicked = (home: Home, bill: UtilityBill) => ticked.has(billKey(home, bill))
  return {
    isTicked,
    toggle: (home, bill, on) =>
      setTicked((previous) => {
        const next = new Set(previous)
        if (on) next.add(billKey(home, bill))
        else next.delete(billKey(home, bill))
        return next
      }),
    total: (of) =>
      of.reduce(
        (sum, home) =>
          unpaidBills(home)
            .filter((bill) => isTicked(home, bill))
            .reduce((homeSum, bill) => homeSum + bill.amount, sum),
        0,
      ),
  }
}

/** Utility bills of one home; unpaid ones have a checkbox. */
export function BillList({ home, selection, className }: { home: Home; selection: BillSelection; className?: string }) {
  return (
    <ul className={cx(s.bills, className)}>
      {home.bills.map((bill) => (
        <li key={bill.id} className={s.bill}>
          <Avatar size={40} logo={bill.logo} />
          <span className={s.billText}>
            <span className={s.billName}>{bill.provider}</span>
            <span className={s.billMeta}>{bill.meta}</span>
          </span>
          {bill.amount > 0 ? (
            <>
              <span className={s.billAmount}>{formatManat(bill.amount)}</span>
              <Checkbox
                checked={selection.isTicked(home, bill)}
                onChange={(on) => selection.toggle(home, bill, on)}
                label={`${bill.provider}, ${formatManat(bill.amount)} — ödənişə əlavə et`}
              />
            </>
          ) : (
            <Lozenge type="positive">Borc yoxdur</Lozenge>
          )}
        </li>
      ))}
    </ul>
  )
}
