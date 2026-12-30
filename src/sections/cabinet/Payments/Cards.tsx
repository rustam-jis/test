import { useState, type ReactNode } from 'react'
import creditCardIcon from '../../../assets/cabinet/icons/credit-card-28.svg'
import lockIcon from '../../../assets/cabinet/icons/lock-16.svg'
import iconPencil from '../../../assets/cabinet/icons/pencil-line-24.svg'
import iconPlus from '../../../assets/cabinet/icons/plus-24.svg'
import iconTrash from '../../../assets/cabinet/icons/trash-2-24.svg'
import { Alert } from '../../../components/Alert/Alert'
import { BankCardMark } from '../../../components/BankCardMark/BankCardMark'
import { Button } from '../../../components/Button/Button'
import { EmptyState } from '../../../components/EmptyState/EmptyState'
import { ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { TextField } from '../../../components/TextField/TextField'
import { newCardColor, type BankCard } from '../../../data/cabinetPayments'
import { addCard, usePayments } from '../../../lib/payments'
import { Card, PageHead } from '../PageParts/PageParts'
import { paymentsCrumb } from './PaidHistory'
import { Sheet, SheetActions, SheetHead } from './Sheet'
import s from './Payments.module.css'

/** Hash of the address that opens the "Yeni kart" dialog; a card's id opens its settings. */
export const NEW_CARD = 'yeni'

export function CardRows({ cards, href, onOpen }: { cards: BankCard[]; href?: (card: BankCard) => string; onOpen?: (card: BankCard) => void }) {
  return (
    <div className={s.bankRows}>
      <ListItems label="Bank kartlarım">
        {cards.map((item) => (
          <ListItem key={item.id} href={href?.(item)} onClick={onOpen && (() => onOpen(item))} leading={<BankCardMark color={item.color} />} title={item.bank} subtitle={`**${item.last4}`} />
        ))}
      </ListItems>
    </div>
  )
}

/** `add` — where to go, or what to do, to add a card. */
export function CardsEmpty({ tall, add }: { tall?: boolean; add: { href: string } | { onClick: () => void } }) {
  return (
    <EmptyState
      tall={tall}
      icon={creditCardIcon}
      title="Bank kartınız yoxdur"
      note="Kartı bir dəfə əlavə edin, ödənişləri daha sürətli edin."
      action={
        <Button variant="secondary" iconLeft={iconPlus} {...add}>
          Kart əlavə edin
        </Button>
      }
    />
  )
}

/** Ödənişlər › Kartlar (Figma 688:41139): the saved cards, a card's settings and a new card. */
export function CardsView() {
  const { cards } = usePayments()
  const [opened, setOpened] = useState(() => window.location.hash.slice(1))
  const card = cards.find(({ id }) => id === opened)
  const close = () => {
    setOpened('')
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }
  return (
    <>
      <PageHead links={[paymentsCrumb]} title="Kartlar" />
      <div className={s.days}>
        <Card>
          {cards.length === 0 ? (
            <CardsEmpty tall add={{ onClick: () => setOpened(NEW_CARD) }} />
          ) : (
            <>
              <CardRows cards={cards} onOpen={({ id }) => setOpened(id)} />
              <div className={s.addCard}>
                <button type="button" className={s.addLink} onClick={() => setOpened(NEW_CARD)}>
                  <MaskIcon src={iconPlus} size={20} />
                  Yeni kart əlavə et
                </button>
              </div>
            </>
          )}
        </Card>
      </div>

      <Sheet open={card !== undefined} label="kart-parametrleri" onClose={close}>
        {card && (
          <>
            <SheetHead id="kart-parametrleri" title="Kart parametrləri" caption={`${card.bank} **${card.last4}`} onClose={close} />
            <SheetActions
              label="Kart əməliyyatları"
              actions={[
                { icon: iconPencil, title: 'Kartın adını dəyiş', href: '#' },
                { icon: iconTrash, title: 'Kartı sil', href: '#' },
              ]}
            />
          </>
        )}
      </Sheet>

      <NewCardSheet
        open={opened === NEW_CARD}
        onClose={close}
        onAdd={(added) => {
          addCard(added)
          close()
        }}
      />
    </>
  )
}

export function NewCardSheet({ open, onClose, onAdd }: { open: boolean; onClose: () => void; onAdd: (card: BankCard) => void }) {
  return (
    <Sheet open={open} label="yeni-kart" onClose={onClose}>
      {open && (
        <>
          <SheetHead id="yeni-kart" title="Yeni kart" caption="Kart məlumatlarınızı daxil edin" onClose={onClose} />
          <NewCardForm onAdd={onAdd} />
        </>
      )}
    </Sheet>
  )
}

const digits = (value: string, max: number) => value.replace(/\D/g, '').slice(0, max)

function expiryError(value: string) {
  if (value.length < 4) return undefined
  const month = Number(value.slice(0, 2))
  if (month < 1 || month > 12) return 'Ayı düzgün daxil edin'
  // A card works until the end of its month
  return new Date(2000 + Number(value.slice(2)), month) <= new Date() ? 'Kartın müddəti bitib' : undefined
}

/** The number and CVC stay in this form: only the last four digits leave it. */
export function NewCardForm({ onAdd, submitLabel = 'Davam et', children }: { onAdd: (card: BankCard) => void; submitLabel?: string; /** Before the button. */ children?: ReactNode }) {
  const [name, setName] = useState('Namiq Məmmədov')
  const [number, setNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')
  const wrongExpiry = expiryError(expiry)
  const ready = name.trim() !== '' && number.length === 16 && expiry.length === 4 && !wrongExpiry && cvc.length === 3
  return (
    <form
      className={s.cardForm}
      onSubmit={(e) => {
        e.preventDefault()
        if (!ready) return
        const network = number.startsWith('4') ? 'Visa' : /^[25]/.test(number) ? 'Mastercard' : 'Bank kartı'
        onAdd({ id: `k${Date.now()}`, bank: network, last4: number.slice(-4), color: newCardColor })
      }}
    >
      <TextField label="Ad Soyad" placeholder="Kartdakı kimi" autoComplete="cc-name" value={name} onChange={setName} />
      <TextField
        label="Kart nömrəsi"
        placeholder="0000 0000 0000 0000"
        inputMode="numeric"
        autoComplete="cc-number"
        value={number.replace(/(\d{4})(?=\d)/g, '$1 ')}
        onChange={(value) => setNumber(digits(value, 16))}
      />
      <div className={s.cardFormRow}>
        <TextField
          label="Bitmə tarixi"
          placeholder="AA/İİ"
          inputMode="numeric"
          autoComplete="cc-exp"
          value={expiry.length > 2 ? `${expiry.slice(0, 2)}/${expiry.slice(2)}` : expiry}
          error={wrongExpiry}
          onChange={(value) => setExpiry(digits(value, 4))}
        />
        <TextField label="CVC/CVV" placeholder="000" type="password" inputMode="numeric" autoComplete="cc-csc" value={cvc} onChange={(value) => setCvc(digits(value, 3))} />
      </div>
      <Alert large title="Eyniləşdirmə və yoxlanış üçün balansınızdan 0,10 ₼ silinəcək və geri qaytarılacaq." />
      {children}
      <Button type="submit" size="large" disabled={!ready}>
        {submitLabel}
      </Button>
      <SecureNote>Kart məlumatları şifrələnmiş şəkildə saxlanılır</SecureNote>
    </form>
  )
}

export function SecureNote({ children }: { children: string }) {
  return (
    <p className={s.secure}>
      <MaskIcon src={lockIcon} size={16} />
      {children}
    </p>
  )
}
