import { homeCards, workHref } from './cabinetHome'
import { catalogEntry, familyMembers, homes, smallCategories, type SmallCategory, type SmallCategoryEntry } from './categoryHub'

/*
 * Xidmətlər page (Figma module view "görünüş=xidmətlər", 451:6910): all fourteen categories as cards.
 * Şəxsi is first, then the four the citizen uses most; those show the same state as their cards on Ana səhifə.
 */
const unpaid = homes.flatMap((home) => home.bills).filter((bill) => bill.amount > 0).length

const important: SmallCategory[] = [
  {
    id: 'aile',
    name: 'Ailə',
    status: `${familyMembers.length} ailə üzvü`,
    services: ['Ailə üzvləri haqqında arayış', 'Azyaşlının ölkəni tərk etməsi üçün razılıq', 'Doğum haqqında şəhadətnamə', 'Nikah haqqında şəhadətnamə'],
  },
  {
    id: 'neqliyyat',
    name: 'Nəqliyyat',
    status: homeCards.transport.subtitle,
    services: ['Cərimələrin ödənilməsi', 'Avtomobilə etibarnamə', 'Sürücülük vəsiqəsinin dəyişdirilməsi', 'Avtomobilin icbari sığortası'],
  },
  {
    id: 'mesgulluq',
    name: 'Məşğulluq',
    status: homeCards.work.subtitle,
    href: workHref,
    services: ['İş yeri haqqında arayış', 'Əmək müqavilələrim', 'Fərdi şəxsi hesab', 'İşsizlik müavinətinin təyin edilməsi'],
  },
  {
    id: 'kommunal',
    name: 'Kommunal',
    status: unpaid ? `${unpaid} ödənilməmiş hesab` : 'Borc yoxdur',
    services: ['Kommunal borcların ödənilməsi', 'Sayğac göstəricisinin göndərilməsi', 'Abunəçi məlumatının dəyişdirilməsi', 'Ödəniş tarixçəm'],
  },
]

const [personal, ...others] = [...smallCategories].sort((a, b) => Number(b.id === 'sexsi') - Number(a.id === 'sexsi'))

export const serviceCategories: SmallCategoryEntry[] = [
  personal,
  ...important.map((category) => {
    const { layers, tint, href, description, count } = catalogEntry(category.name)
    return { ...category, label: category.label ?? category.name, layers, tint, href: category.href ?? href, description, count }
  }),
  ...others,
]
