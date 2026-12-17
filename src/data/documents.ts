import type { ListField } from '../components/ListItem/ListItem'
import { cabinetBase } from '../lib/cabinetPath'
import { cabinetUser } from './cabinet'

import iconBriefcase from '../assets/cabinet/icons/briefcase-24.svg'
import iconBusiness from '../assets/cabinet/icons/briefcase-business-24.svg'
import iconCar from '../assets/cabinet/icons/car-front-24.svg'
import iconChart from '../assets/cabinet/icons/chart-no-axes-combined-24.svg'
import iconBadge from '../assets/cabinet/icons/file-badge-24.svg'
import iconCheck from '../assets/cabinet/icons/file-check-corner-24.svg'
import iconMinus from '../assets/cabinet/icons/file-minus-24.svg'
import iconPen from '../assets/cabinet/icons/file-pen-line-24.svg'
import iconGraduation from '../assets/cabinet/icons/graduation-cap-24.svg'
import iconHouse from '../assets/cabinet/icons/house-24.svg'
import iconLandmark from '../assets/cabinet/icons/landmark-24.svg'
import iconLanguages from '../assets/cabinet/icons/languages-24.svg'
import iconScale from '../assets/cabinet/icons/scale-24.svg'
import iconStamp from '../assets/cabinet/icons/stamp-24.svg'
import iconUmbrella from '../assets/cabinet/icons/umbrella-24.svg'
import iconUser from '../assets/cabinet/icons/user-24.svg'

/*
 * Şəxsi kabinet · Sənədlərim (Figma page 512:1818), after the mobile app's Sənədlər tab:
 * vəsiqələr → müraciətlər → seven document types → category → active / expired documents → details or a new one.
 * Demo data. The app's detail screens all repeat one employment contract, so the fields here are written per type.
 */

export const documentsBase = `${cabinetBase}/senedler`

/* ── Vəsiqələr (`kabinet / vəsiqə kartı`, 512:1992) ── */

export type IdCard = {
  id: string
  title: string
  validity: string
  color: 'blue' | 'green' | 'orange' | 'magenta'
  /** The two values on the card; both can be copied. */
  facts: [ListField, ListField]
  fields: ListField[]
}

const person: ListField[] = [
  { label: 'Soyadı, adı, atasının adı', value: 'Məmmədov Namiq Elçin oğlu' },
  { label: 'Doğum tarixi', value: '14.03.1988' },
  { label: 'Doğum yeri', value: 'Azərbaycan Respublikası, Bakı şəhəri' },
  { label: 'Vətəndaşlığı', value: 'Azərbaycan Respublikası' },
]

export const idCards: IdCard[] = [
  {
    id: 'sexsiyyet-vesiqesi',
    title: 'Şəxsiyyət vəsiqəsi',
    validity: 'Etibarlıdır: 21.05.2029',
    color: 'blue',
    facts: [
      { label: 'FİN', value: cabinetUser.fin },
      { label: 'Seriya nömrəsi', value: 'AA 1234567' },
    ],
    fields: [
      ...person,
      { label: 'Qeydiyyat ünvanı', value: 'Bakı ş., Nəsimi r., Nizami küç. 12' },
      { label: 'Qeydiyyat tarixi', value: '02.09.2015' },
      { label: 'Cinsi', value: 'Kişi' },
      { label: 'Ailə vəziyyəti', value: 'Evli' },
      { label: 'Qan qrupu', value: 'O (I) Rh+' },
      { label: 'Gözlərinin rəngi', value: 'Qara' },
      { label: 'Boyu', value: '180 sm' },
      { label: 'Hərbi mükəlləfiyyəti', value: 'Mükəlləfiyyətli' },
      { label: 'Vəsiqəni verən orqan', value: 'ASAN Bakı' },
      { label: 'Vəsiqənin verilmə tarixi', value: '21.05.2019' },
    ],
  },
  {
    id: 'pasport',
    title: 'Ümumvətəndaş pasportu',
    validity: 'Etibarlıdır: 14.03.2031',
    color: 'green',
    facts: [
      { label: 'FİN', value: cabinetUser.fin },
      { label: 'Seriya nömrəsi', value: 'C 01234567' },
    ],
    fields: [...person, { label: 'Pasportu verən orqan', value: 'ASAN Bakı' }, { label: 'Pasportun verilmə tarixi', value: '14.03.2021' }],
  },
  {
    id: 'suruculuk-vesiqesi',
    title: 'Sürücülük vəsiqəsi',
    validity: 'Etibarlıdır: 02.10.2030',
    color: 'orange',
    facts: [
      { label: 'Kateqoriya', value: 'B, C' },
      { label: 'Seriya nömrəsi', value: 'AZE 12345678' },
    ],
    fields: [...person, { label: 'Vəsiqəni verən orqan', value: 'DYP' }, { label: 'Vəsiqənin verilmə tarixi', value: '02.10.2020' }],
  },
  {
    id: 'nikah-sehadetnamesi',
    title: 'Nikah şəhadətnaməsi',
    validity: 'Müddətsiz',
    color: 'magenta',
    facts: [
      { label: 'Verilmə tarixi', value: '18.09.2015' },
      { label: 'Seriya nömrəsi', value: 'AZ-II 1234567' },
    ],
    fields: [
      { label: 'Ər', value: 'Məmmədov Namiq Elçin oğlu' },
      { label: 'Arvad', value: 'Məmmədova Günay' },
      { label: 'Nikahın bağlanma tarixi', value: '18.09.2015' },
      { label: 'Şəhadətnaməni verən orqan', value: 'Ədliyyə Nazirliyi' },
    ],
  },
]

export const idCardHref = (card: IdCard) => `${documentsBase}/vesiqe/${card.id}`

/* ── Sənəd növləri ────────────────────────────────────── */

export type CitizenDocument = {
  id: string
  title: string
  /** Second line of the row. */
  meta: string
  /** pending — being prepared or waiting for a signature; active — in force; expired — under "Müddəti bitmiş". */
  state: 'pending' | 'active' | 'expired'
  status: string
  /** Who gave it to whom, for the Verdiyim / Mənə verilən filter. */
  direction?: 'given' | 'received'
  /** Progress of a pending document. */
  step?: { current: number; total: number; label: string }
  fields: ListField[]
  /** Contracts: start and end date. */
  period?: [string, string]
  /** Contracts: the other side. */
  party?: string
}

export type DocumentCategory = {
  id: string
  label: string
  icon: string
  documents: CitizenDocument[]
  /** What can be ordered here ("Yeni …"). */
  templates: string[]
}

export type DocumentType = {
  id: string
  title: string
  icon: string
  subtitle: string
  /** Button, page title and empty state; a type without it only lists documents. */
  create?: { label: string; empty: string }
  filters?: { given: string; received: string }
  categories: DocumentCategory[]
}

const pending = { state: 'pending', status: 'Hazırlanır' } as const
const active = { state: 'active', status: 'Qüvvədədir' } as const
const expired = { state: 'expired', status: 'Qüvvədən düşüb' } as const

const me = cabinetUser.fullName
const pair = (entries: [string, string][]): ListField[] => entries.map(([label, value]) => ({ label, value }))

const power = (id: string, title: string, object: [string, string], person: string, number: string, from: string, to: string, received = false): Omit<CitizenDocument, 'state' | 'status'> => ({
  id,
  title,
  meta: `${object[1]} · ${received ? 'Etibar edən' : 'Etibar edilib'}: ${person} · ${to}-dək`,
  direction: received ? 'received' : 'given',
  fields: pair([
    ['Etibarnaməni verən', received ? person : me],
    ['Etibar edilən şəxs', received ? me : person],
    ['Verənin FİN-i', received ? '6XYZ7K8' : cabinetUser.fin],
    ['Etibar edilənin FİN-i', received ? cabinetUser.fin : '6XYZ7K8'],
    object,
    ['Etibarnamənin nömrəsi', number],
    ['Verilmə tarixi', from],
    ['Bitmə tarixi', to],
  ]),
})

const application = (id: string, title: string, number: string, date: string, extra?: [string, string]): Omit<CitizenDocument, 'state' | 'status'> => ({
  id,
  title,
  meta: [`Yaradılıb: ${date}`, extra && `${extra[0]}: ${extra[1]}`].filter(Boolean).join(' · '),
  fields: pair([['Ərizəni yazan', me], ['Ərizənin nömrəsi', number], ['Yaradılma tarixi', date], ...(extra ? [extra] : [])]),
})

const certificate = (id: string, title: string, issuer: string, number: string, from: string, to: string): Omit<CitizenDocument, 'state' | 'status'> => ({
  id,
  title,
  meta: `${issuer} · Yaradılıb: ${from} · ${to}-dək`,
  fields: pair([['Arayış kimə verilib', me], ['Verən qurum', issuer], ['Arayışın nömrəsi', number], ['Yaradılma tarixi', from], ['Etibarlılıq müddəti', to]]),
})

const contract = (id: string, title: string, role: string, side: string, number: string, from: string, to: string, received = false): Omit<CitizenDocument, 'state' | 'status'> => ({
  id,
  title,
  meta: `${role}: ${side} · İmzalanıb: ${from}`,
  direction: received ? 'received' : 'given',
  period: [from, to],
  party: side,
  fields: pair([['Müqaviləni yaradan', received ? side : me], [role, received ? me : side], ['Müqavilənin nömrəsi', number], ['Başlanma tarixi', from], ['Bitmə tarixi', to]]),
})

/** An employment contract: the employer makes it, the citizen signs. */
const employment = (id: string, position: string, employer: string, number: string, from: string, to: string): Omit<CitizenDocument, 'state' | 'status'> => ({
  ...contract(id, position, 'İşçi', employer, number, from, to, true),
  meta: `İşəgötürən: ${employer} · ${to}-dək`,
})

const translation = (id: string, title: string, number: string, from: string, due: string): Omit<CitizenDocument, 'state' | 'status'> => ({
  id,
  title,
  meta: `Yaradılıb: ${from} · Təhvil tarixi: ${due}`,
  fields: pair([['Sifariş edən', me], ['Dil', 'Azərbaycan → İngilis'], ['Sifarişin nömrəsi', number], ['Yaradılma tarixi', from], ['Təhvil tarixi', due]]),
})

const policy = (id: string, title: string, object: [string, string], company: string, number: string, from: string, to: string): Omit<CitizenDocument, 'state' | 'status'> => ({
  id,
  title,
  meta: `${object[1]} · ${company} · ${to}-dək`,
  fields: pair([['Sığortalı', me], ['Sığorta şirkəti', company], object, ['Polisin nömrəsi', number], ['Başlanma tarixi', from], ['Bitmə tarixi', to]]),
})

const birth = (id: string, child: string, number: string, date: string): CitizenDocument => ({
  id,
  title: 'Doğum haqqında şəhadətnamə',
  meta: `${child} · ${number}`,
  ...active,
  fields: pair([['Kimə verilib', child], ['Seriya nömrəsi', number], ['Verilmə tarixi', date], ['Verən orqan', 'Ədliyyə Nazirliyi']]),
})

export const documentTypes: DocumentType[] = [
  {
    id: 'etibarnameler',
    title: 'Etibarnamələr',
    icon: iconBadge,
    subtitle: 'Nəqliyyat, əmlak, şəxsi və vətəndaşlıq',
    create: { label: 'Yeni etibarnamə', empty: 'Aktiv etibarnaməniz yoxdur' },
    filters: { given: 'Verdiyim etibarnamələr', received: 'Mənə verilən etibarnamələr' },
    categories: [
      {
        id: 'neqliyyat',
        label: 'Nəqliyyat',
        icon: iconCar,
        documents: [
          {
            ...power('e-114701', 'Nəqliyyatdan istifadə etibarnaməsi', ['Nəqliyyat vasitəsi', 'BMW 330i, 10-AB-123'], 'Kəmalə Kərimova', '2026-114701', '10.12.2026', '10.12.2027'),
            ...pending,
            step: { current: 1, total: 3, label: 'Qəbul edilib' },
          },
          { ...power('e-084211', 'Nəqliyyatdan istifadə etibarnaməsi', ['Nəqliyyat vasitəsi', 'Mercedes Benz E-Class, 77-UD-365'], 'Kəmalə Kərimova', '2026-084211', '10.06.2026', '10.06.2027'), ...active },
          { ...power('e-031120', 'Nəqliyyatdan istifadə etibarnaməsi', ['Nəqliyyat vasitəsi', 'Mercedes Benz E-Class, 77-UD-365'], 'Günay Məmmədova', '2025-031120', '12.03.2025', '12.03.2026'), ...expired },
          { ...power('e-100874', 'DYP-də təmsilçilik etibarnaməsi', ['Nəqliyyat vasitəsi', 'BMW 330i, 10-AB-123'], 'Kəmalə Kərimova', '2024-100874', '01.11.2024', '01.11.2025'), ...expired },
        ],
        templates: ['Nəqliyyat vasitəsindən istifadə üçün etibarnamə', 'Nəqliyyat vasitəsinə sərəncam etibarnaməsi', 'DYP-də təmsilçilik etibarnaməsi'],
      },
      {
        id: 'emlak',
        label: 'Əmlak',
        icon: iconHouse,
        documents: [{ ...power('e-112980', 'Daşınmaz əmlaka sərəncam etibarnaməsi', ['Əmlak', 'Mənzil, Nizami küç. 12'], 'Kəmalə Kərimova', '2026-112980', '01.12.2026', '01.12.2027'), ...active }],
        templates: ['Daşınmaz əmlaka sərəncam etibarnaməsi', 'Kommunal məsələlərində təmsilçilik etibarnaməsi'],
      },
      {
        id: 'sexsi',
        label: 'Şəxsi və vətəndaşlıq',
        icon: iconUser,
        documents: [{ ...power('e-090455', 'Dövlət qurumlarında təmsilçilik etibarnaməsi', ['Səlahiyyət', 'Sənəd əməliyyatları'], 'Nazilə Məmmədova', '2026-090455', '10.07.2026', '10.07.2027', true), ...active }],
        templates: ['Dövlət qurumlarında təmsilçilik etibarnaməsi', 'Banklarda təmsilçilik etibarnaməsi', 'Vəkil etibarnaməsi'],
      },
    ],
  },
  {
    id: 'erizeler',
    title: 'Ərizələr',
    icon: iconPen,
    subtitle: 'Şəxsi və vətəndaşlıq, əmlak, notariat, dövlət qurumları',
    create: { label: 'Yeni ərizə', empty: 'Aktiv ərizəniz yoxdur' },
    categories: [
      {
        id: 'sexsi',
        label: 'Şəxsi və vətəndaşlıq',
        icon: iconUser,
        documents: [
          {
            ...application('a-114310', 'Azyaşlının ölkəni tərk etməsi ilə bağlı ərizə', '2026-114310', '07.12.2026', ['Müşayiətçi', 'Yoxdur']),
            state: 'pending',
            status: 'Baxılır',
            step: { current: 2, total: 3, label: 'İcradadır' },
          },
          { ...application('a-071204', 'Azyaşlının ölkəni tərk etməsi ilə bağlı ərizə', '2026-071204', '02.06.2026', ['Müşayiətçi', 'Günay Məmmədova']), ...active },
          { ...application('a-050118', 'Azyaşlının ölkəni tərk etməsi ilə bağlı ərizə', '2025-050118', '10.06.2025', ['Müşayiətçi', 'Günay Məmmədova']), ...expired },
        ],
        templates: ['Doğumun qeydiyyatı haqqında ərizə', 'Azyaşlıya pasportun verilməsi haqqında ərizə', 'Nikahın bağlanması haqqında ərizə', 'Ölümün qeydiyyatı haqqında ərizə', 'Övladlığa götürmə ilə bağlı ərizə', 'Sərbəst məzmunlu ərizə'],
      },
      {
        id: 'emlak',
        label: 'Əmlak',
        icon: iconHouse,
        documents: [{ ...application('a-066310', 'Əmlakın dövlət qeydiyyatı üçün ərizə', '2026-066310', '18.05.2026'), ...active }],
        templates: ['Yaşayış sahəsində qeydiyyata alınma ərizəsi', 'Əmlakın dövlət qeydiyyatı üçün ərizə', 'Çıxarış üçün ərizə', 'Texniki pasport üçün ərizə', 'Sayğacın ad dəyişdirilməsi'],
      },
      {
        id: 'notariat',
        label: 'Notariat',
        icon: iconStamp,
        documents: [{ ...application('a-060921', 'Vərəsəliyin qəbul edilməsi haqqında ərizə', '2026-060921', '04.05.2026', ['Vərəsə', me]), ...active }],
        templates: ['Vərəsəliyin qəbul edilməsi haqqında ərizə', 'Vərəsəlikdən imtina ərizəsi', 'Vərəsəlik şəhadətnaməsinin verilməsi haqqında ərizə', 'Razılıq ərizələri', 'Sənədlərin təsdiqi ilə bağlı ərizələr'],
      },
      {
        id: 'dovlet-qurumlari',
        label: 'Dövlət qurumları',
        icon: iconLandmark,
        documents: [{ ...application('a-099001', 'Dövlət orqanına müraciət', '2026-099001', '20.09.2026'), ...active }],
        templates: ['Dövlət orqanına müraciət', 'Məlumat sorğusu', 'Şikayət', 'Təklif', 'Müraciət', 'Elektron xidmət üçün ərizə'],
      },
    ],
  },
  {
    id: 'arayislar',
    title: 'Arayışlar',
    icon: iconCheck,
    subtitle: 'Ailə və şəxsi, əmək və iş, nəqliyyat, əmlak, hüquqi',
    create: { label: 'Yeni arayış', empty: 'Aktiv arayışınız yoxdur' },
    categories: [
      {
        id: 'aile',
        label: 'Ailə və şəxsi',
        icon: iconUser,
        documents: [
          { ...certificate('r-113870', 'Yaşayış yeri haqqında arayış', 'DİN', '2026-113870', '05.12.2026', '05.06.2027'), ...active },
          { ...certificate('r-041205', 'Yaşayış yeri haqqında arayış', 'DİN', '2025-041205', '10.04.2025', '10.10.2025'), ...expired },
        ],
        templates: ['Yaşayış yeri haqqında arayış', 'Qeydiyyat yeri haqqında arayış', 'Ailə üzvləri haqqında arayış', 'Ailə vəziyyəti haqqında arayış'],
      },
      {
        id: 'emek',
        label: 'Əmək və iş',
        icon: iconBriefcase,
        documents: [{ ...certificate('r-101450', 'İş yerinə dair arayış', 'DSMF', '2026-101450', '12.10.2026', '12.04.2027'), ...active }],
        templates: ['İş yerinə dair arayış', 'Əmək stajı haqqında arayış', 'Əmək fəaliyyəti haqqında arayış', 'İşsizliyə dair arayış', 'Pensiya haqqında arayış', 'Sosial ödəniş haqqında arayış'],
      },
      {
        id: 'neqliyyat',
        label: 'Nəqliyyat',
        icon: iconCar,
        documents: [],
        templates: ['Qeydiyyatda olan nəqliyyat vasitələri barədə arayış', 'Nəqliyyat vasitəsinin qeydiyyatı barədə arayış', 'Nəqliyyat vasitəsinin axtarışda və ya yüklü olub-olmaması haqqında arayış', 'Nəqliyyat vasitəsinin zədələnməsinə dair arayış'],
      },
      {
        id: 'emlak',
        label: 'Əmlak',
        icon: iconHouse,
        documents: [{ ...certificate('r-088120', 'Əmlakla bağlı arayış', 'Daşınmaz Əmlakın Dövlət Reyestri', '2026-088120', '30.08.2026', '28.02.2027'), ...active }],
        templates: ['Əmlakla bağlı arayış'],
      },
      {
        id: 'huquqi',
        label: 'Hüquqi',
        icon: iconScale,
        documents: [],
        templates: ['Məhkumluq haqqında arayış', 'Əmlak üzərində həbs/yüklülük barədə arayış'],
      },
    ],
  },
  {
    id: 'sehadetnameler',
    title: 'Şəhadətnamələr',
    icon: iconMinus,
    subtitle: 'Doğum, nikah, ölüm, övladlığa götürmə',
    categories: [
      {
        id: 'hamisi',
        label: 'Hamısı',
        icon: iconMinus,
        documents: [
          birth('s-1234567', 'Məmmədov Elgün Namiq', 'AA-III 1234567', '20.04.2017'),
          birth('s-7654321', 'Məmmədov Namiq Elçin', 'AA-I 7654321', '25.03.1988'),
        ],
        templates: [],
      },
    ],
  },
  {
    id: 'muqavileler',
    title: 'Müqavilələr',
    icon: iconPen,
    subtitle: 'Əmlak, iş və əmək, maliyyə, biznes',
    create: { label: 'Yeni müqavilə', empty: 'Aktiv müqaviləniz yoxdur' },
    filters: { given: 'Verdiyim müqavilələr', received: 'Mənə verilən müqavilələr' },
    categories: [
      {
        id: 'emlak',
        label: 'Əmlak',
        icon: iconHouse,
        documents: [
          { ...contract('m-076540', 'Daşınmaz əmlakın kirayə müqaviləsi', 'Kirayəçi', 'Natiq Məmmədov', '2026-076540', '10.06.2026', '10.06.2027'), ...active },
          { ...contract('m-041020', 'Daşınmaz əmlakın kirayə müqaviləsi', 'Kirayəçi', 'Natiq Məmmədov', '2025-041020', '10.06.2025', '10.06.2026'), ...expired },
        ],
        templates: ['Alqı-satqı müqaviləsi', 'Kirayə müqaviləsi', 'Renta müqaviləsi', 'İpoteka müqaviləsi', 'Qarışıq müqavilə'],
      },
      {
        id: 'is',
        label: 'İş və əmək',
        icon: iconBriefcase,
        documents: [
          { ...employment('m-114900', 'İnsan resursları üzrə qrup rəhbəri', 'Kapital Bank ASC', '2026-114900', '15.12.2026', '15.12.2027'), state: 'pending', status: 'İmza gözlənir' },
          { ...employment('m-078110', 'İnsan resursları üzrə baş mütəxəssis', 'Kapital Bank ASC', '2026-078110', '10.06.2026', '10.06.2027'), ...active },
          { ...employment('m-044020', 'İnsan resursları üzrə aparıcı mütəxəssis', 'Kapital Bank ASC', '2025-044020', '10.06.2025', '10.06.2026'), ...expired },
          { ...employment('m-090310', 'İnsan resursları üzrə mütəxəssis', 'Kapital Bank ASC', '2024-090310', '10.09.2024', '10.06.2025'), ...expired },
          { ...employment('m-022310', 'Layihə meneceri', 'Jeyhun Imanov Studio', '2023-022310', '01.02.2023', '01.02.2024'), ...expired },
        ],
        templates: ['Əmək müqaviləsi'],
      },
      {
        id: 'maliyye',
        label: 'Maliyyə',
        icon: iconChart,
        documents: [{ ...contract('m-081230', 'Borc müqaviləsi', '2-ci tərəf', 'Natiq Məmmədov', '2026-081230', '10.07.2026', '10.07.2027'), ...active }],
        templates: ['Kredit müqaviləsi', 'Borc müqaviləsi', 'Girov müqaviləsi', 'Bank müqavilələri'],
      },
      { id: 'biznes', label: 'Biznes', icon: iconBusiness, documents: [], templates: ['Təsis müqaviləsi', 'Tərəfdaşlıq müqaviləsi', 'Payın alqı-satqısı'] },
    ],
  },
  {
    id: 'tercumeler',
    title: 'Tərcümələr',
    icon: iconLanguages,
    subtitle: 'Şəxsi sənədlər, təhsil, iş və əmək, hüquqi',
    create: { label: 'Yeni tərcümə', empty: 'Tərcümə edilmiş sənədiniz yoxdur' },
    categories: [
      {
        id: 'sexsi',
        label: 'Şəxsi sənədlər',
        icon: iconUser,
        documents: [{ ...translation('t-093310', 'Doğum haqqında şəhadətnamə', '2026-093310', '10.09.2026', '17.09.2026'), ...active }],
        templates: ['Şəxsiyyət vəsiqəsi', 'Xarici pasport', 'Doğum haqqında şəhadətnamə', 'Nikah haqqında şəhadətnamə', 'Ölüm haqqında şəhadətnamə', 'Vətəndaşlıq sənədləri'],
      },
      {
        id: 'tehsil',
        label: 'Təhsil',
        icon: iconGraduation,
        documents: [{ ...translation('t-012200', 'Diplom', '2026-012200', '20.01.2026', '27.01.2026'), ...active }],
        templates: ['Diplom', 'Sertifikat', 'Attestat', 'Transkript', 'Təhsil haqqında arayış'],
      },
      { id: 'is', label: 'İş və əmək', icon: iconBriefcase, documents: [], templates: ['Əmək kitabçası', 'İş yerindən arayış', 'Əmək müqaviləsi', 'İş stajı haqqında sənəd'] },
      { id: 'huquqi', label: 'Hüquqi', icon: iconScale, documents: [], templates: ['Etibarnamə', 'Ərizə', 'Məhkəmə qərarı', 'Qətnamə', 'Müqavilə', 'Nizamnamə', 'VÖEN', 'Vergi çıxarışı'] },
    ],
  },
  {
    id: 'sigorta',
    title: 'Sığorta',
    icon: iconUmbrella,
    subtitle: 'Nəqliyyat, əmlak, şəxsi',
    create: { label: 'Yeni sığorta', empty: 'Aktiv sığortanız yoxdur' },
    categories: [
      {
        id: 'neqliyyat',
        label: 'Nəqliyyat',
        icon: iconCar,
        documents: [{ ...policy('p-553120', 'İcbari avtomobil sığortası', ['Nəqliyyat vasitəsi', 'BMW 330i, 10-AB-123'], 'Paşa Sığorta', '2025-553120', '29.12.2025', '29.12.2026'), ...active }],
        templates: ['İcbari avtomobil sığortası', 'KASKO', 'Sürücü/sərnişin sığortası'],
      },
      {
        id: 'emlak',
        label: 'Əmlak',
        icon: iconHouse,
        documents: [{ ...policy('p-410077', 'Daşınmaz əmlakın icbari sığortası', ['Əmlak', 'Mənzil, Nizami küç. 12'], 'Paşa Sığorta', '2026-410077', '10.06.2026', '10.06.2027'), ...active }],
        templates: ['Mənzil sığortası', 'Ev sığortası', 'Daşınmaz əmlakın icbari sığortası', 'Əmlakın könüllü sığortası'],
      },
      { id: 'sexsi', label: 'Şəxsi', icon: iconUser, documents: [], templates: ['Həyat sığortası', 'Sağlamlıq sığortası', 'Səyahət sığortası', 'İşəgötürənin məsuliyyət sığortası'] },
    ],
  },
]

export const typeHref = (type: DocumentType) => `${documentsBase}/${type.id}`
export const documentHref = (type: DocumentType, document: CitizenDocument) => `${typeHref(type)}/${document.id}`
/** Last path segment of the "Yeni …" page; document ids never equal it. */
export const NEW = 'yeni'

export const documentsOf = (type: DocumentType) => type.categories.flatMap((category) => category.documents)
export const pendingCount = (type: DocumentType) => documentsOf(type).filter((document) => document.state === 'pending').length

/* ── Sənəd müraciətlərim ──────────────────────────────── */

const find = (typeId: string, documentId: string) => {
  const type = documentTypes.find((item) => item.id === typeId)!
  const document = documentsOf(type).find((item) => item.id === documentId)!
  return { icon: type.icon, href: documentHref(type, document) }
}

export const documentRequests = [
  { ...find('etibarnameler', 'e-114701'), title: 'Nəqliyyat vasitəsindən istifadə üçün etibarnamə', meta: 'Etibarnamə · Mərhələ 1 / 3', status: 'Qəbul edilib', done: false },
  { ...find('erizeler', 'a-114310'), title: 'Azyaşlının ölkəni tərk etməsi ilə bağlı ərizə', meta: 'Ərizə · Mərhələ 2 / 3', status: 'İcradadır', done: false },
  { ...find('etibarnameler', 'e-112980'), title: 'Daşınmaz əmlaka sərəncam etibarnaməsi', meta: 'Etibarnamə · Mərhələ 3 / 3', status: 'Sənəd hazırdır', done: true },
]
