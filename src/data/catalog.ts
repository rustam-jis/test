import type { LogoBounds } from '../components/CategoryItem/CategoryItem'
import { agencies, categories, lifeEventsDesktop, type Agency, type Category, type LifeEvent } from './home'

type Details = { description: string; count: number }
type Lookup = Record<string, [description: string, count: number]>

export type CategoryWithServices = Category & Details
export type LifeEventWithServices = LifeEvent & Details
export type AgencyWithServices = Agency & Details & { bounds: LogoBounds }

const withDetails = <T extends { name: string }>(items: T[], lookup: Lookup, kind: string): Array<T & Details> =>
  items.map((item) => {
    const entry = lookup[item.name]
    if (!entry) throw new Error(`No catalog details for ${kind}: ${item.name}`)
    return { ...item, description: entry[0], count: entry[1] }
  })

/**
 * Short lead and service count per category, for the larger catalog cards (Home V-4, V-5).
 * The first eight come from the Figma `card / service` (377:40658); Rabitə, Hərbi, Miqrasiya,
 * Sağlamlıq, Sosial müdafiə və təminat and Gömrük are placeholders.
 */
const categoryDetails: Lookup = {
  Notariat: ['Etibarnamə, vərəsəlik, sənədlərin təsdiqi', 34],
  Nəqliyyat: ['Sürücülük vəsiqəsi, qeydiyyat, cərimələr', 56],
  Şəxsi: ['Şəxsiyyət vəsiqəsi, pasport, qeydiyyat', 48],
  Məşğulluq: ['İş axtarışı, əmək müqaviləsi', 27],
  Ailə: ['Nikah, doğum, uşaq müavinətləri', 31],
  Təhsil: ['Diplom, qəbul, təhsil sənədləri', 42],
  Rabitə: ['Mobil nömrə, internet, poçt xidmətləri', 15],
  Kommunal: ['İşıq, qaz, su, abonent xidmətləri', 23],
  Əmlak: ['Daşınmaz əmlak, çıxarış, qeydiyyat', 38],
  Hərbi: ['Hərbi qeydiyyat, çağırış, arayışlar', 19],
  Miqrasiya: ['Yaşayış icazəsi, vətəndaşlıq, viza', 21],
  Sağlamlıq: ['Həkim qəbulu, tibbi arayışlar, sığorta', 29],
  'Sosial müdafiə və təminat': ['Pensiya, müavinət, sosial yardım', 36],
  Gömrük: ['Bəyannamə, rüsumlar, bağlama izləmə', 17],
}

export const catalogCategories: CategoryWithServices[] = withDetails(categories, categoryDetails, 'category')

/**
 * Life events: Ailə qururam, Avtomobil alıram, Ev alıram, Uşağım dünyaya gəldi and Təqaüdə çıxıram
 * reuse the V-3 slider text; the rest are placeholders.
 */
const lifeEventDetails: Lookup = {
  'Uşaq gözləyirəm': ['Hamiləlik qeydiyyatı, analıq müavinəti', 8],
  'Uşağım məktəbə gedir': ['Məktəbə qəbul, sənədlər, dərsliklər', 6],
  'Ali məktəbə qəbul oldum': ['Tələbə bileti, təqaüd, yataqxana', 7],
  'Ailə qururam': ['Nikahın qeydiyyatı, soyad dəyişikliyi', 5],
  'Avtomobil alıram': ['Qeydiyyat, sığorta, nömrə nişanı', 8],
  'Ev alıram': ['Mülkiyyət hüququ, kommunal abunəlik', 9],
  'Kirayə ev tuturam': ['Kirayə müqaviləsi, yaşayış yeri qeydiyyatı', 4],
  'Sürücülük vəsiqəsi alıram': ['İmtahan, tibbi arayış, vəsiqənin verilməsi', 5],
  'İşə düzəlirəm': ['Əmək müqaviləsi, sosial sığorta', 6],
  'Uşağım dünyaya gəldi': ['Doğum şəhadətnaməsi, müavinət', 6],
  'Təqaüdə çıxıram': ['Pensiya təyinatı, kalkulyator', 6],
  'Əlillik statusu alıram': ['Tibbi-sosial ekspertiza, müavinət', 5],
  'Sosial yardım alıram': ['Ünvanlı sosial yardım, müraciət', 4],
  'Həkimə müraciət edirəm': ['Həkim qəbulu, e-resept, arayış', 7],
  'Xaricə səyahət edirəm': ['Pasport, viza, gömrük qaydaları', 6],
  'Azərbaycana köçürəm': ['Yaşayış icazəsi, qeydiyyat, vətəndaşlıq', 8],
  'Şəxsiyyət vəsiqəsi alıram': ['Vəsiqənin verilməsi və dəyişdirilməsi', 4],
  'Hərbi xidmətə gedirəm': ['Çağırış, möhlət, hərbi bilet', 5],
}

export const catalogLifeEvents: LifeEventWithServices[] = withDetails(lifeEventsDesktop, lifeEventDetails, 'life event')

/**
 * Agencies: Ədliyyə, Daxili İşlər and Müdafiə text + counts and the ƏƏSMN count follow the
 * user's reference cards; the rest are placeholders.
 */
const agencyDetails: Lookup = {
  'Ədliyyə Nazirliyi': ['Notariat, məhkumluq arayışı, nikah qeydiyyatı', 34],
  'Daxili İşlər Nazirliyi': ['Vəsiqə, yaşayış yeri, sürücülük', 52],
  'Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi': ['Pensiya, müavinət, əmək münasibətləri', 41],
  'Müdafiə Nazirliyi': ['Hərbi qeydiyyat və arayışlar', 15],
  'Səhiyyə Nazirliyi': ['Həkim qəbulu, tibbi arayışlar', 18],
  'Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi': ['Rabitə, nəqliyyat, rəqəmsal xidmətlər', 27],
  'Kənd Təsərrüfatı Nazirliyi': ['Fermer qeydiyyatı, subsidiyalar', 12],
  'İqtisadiyyat Nazirliyi': ['Biznes qeydiyyatı, vergi, lisenziyalar', 36],
  'Energetika Nazirliyi': ['Elektrik, qaz, enerji lisenziyaları', 9],
  'Fövqəladə Hallar Nazirliyi': ['Yanğın təhlükəsizliyi, icazələr', 11],
  'Xarici İşlər Nazirliyi': ['Konsulluq, sənədlərin leqallaşdırılması', 14],
  'Gənclər və İdman Nazirliyi': ['Gənclər proqramları, idman qurumları', 8],
  'Dövlət Sosial Müdafiə Fondu': ['Pensiya, sosial sığorta, müavinətlər', 22],
  'Azərbaycan Yerüstü Nəqliyyat Agentliyi': ['Daşıma lisenziyası, taksi, avtovağzallar', 16],
}

/**
 * Visible part of each logo inside its kit box (`.logo / government` crop), measured from the
 * rendered images (alpha > 40). The catalog cards use it to draw every logo at the same size.
 */
const logoBounds: Record<string, LogoBounds> = {
  'Ədliyyə Nazirliyi': [0.125, 0.0867, 0.8733, 0.905],
  'Daxili İşlər Nazirliyi': [0.2733, 0.1817, 0.7317, 0.8017],
  'Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi': [0.0817, 0.0817, 0.9367, 0.9317],
  'Müdafiə Nazirliyi': [0.21, 0.1533, 0.7933, 0.8967],
  'Səhiyyə Nazirliyi': [0.1083, 0.105, 0.905, 0.9017],
  'Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi': [0.09, 0.0983, 0.9017, 0.91],
  'Kənd Təsərrüfatı Nazirliyi': [0.1033, 0.1083, 0.8417, 0.88],
  'İqtisadiyyat Nazirliyi': [0.0533, 0.0533, 0.9383, 0.9383],
  'Energetika Nazirliyi': [0.0883, 0.0933, 0.9117, 0.9167],
  'Fövqəladə Hallar Nazirliyi': [0.0667, 0.0667, 0.955, 0.955],
  'Xarici İşlər Nazirliyi': [0.0917, 0.0733, 0.895, 0.9617],
  'Gənclər və İdman Nazirliyi': [0.09, 0.2567, 0.9133, 0.7733],
  'Dövlət Sosial Müdafiə Fondu': [0.1783, 0.1483, 0.8617, 0.8333],
  'Azərbaycan Yerüstü Nəqliyyat Agentliyi': [0.185, 0.1467, 0.9067, 0.8633],
}

export const catalogAgencies: AgencyWithServices[] = withDetails(agencies, agencyDetails, 'agency').map((agency) => {
  const bounds = logoBounds[agency.name]
  if (!bounds) throw new Error(`No logo bounds for agency: ${agency.name}`)
  return { ...agency, bounds }
})
