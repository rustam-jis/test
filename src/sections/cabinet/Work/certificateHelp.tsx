import type { Faq, PanelContext } from '../../../components/GovAi/GovAiPanel'
import { certificateHref, certificatesHref, contractsHref, readyCertificate, readPhone, type Purpose } from '../../../data/work'
import s from '../Payments/Payments.module.css'

export const steps = ['Arayışın tərkibi', 'Təyinat və təqdimat', 'Əlaqə məlumatları', 'Təsdiq']

/** What is going on in the order; the panel's words follow from it. `stuck` — no step forward for a while. */
export type Situation =
  | { step: 'terkib'; withSalary?: boolean; salary?: string; stuck: boolean }
  | { step: 'teyinat'; purpose?: Purpose; addressed?: boolean; recipient: string; stuck: boolean; onGeneral: () => void }
  | { step: 'elaqe'; phone: string; wrongPhone: boolean; wrongEmail: boolean; stuck: boolean; onNoEmail: () => void }
  | { step: 'tesdiq' }
  | { step: 'hazir' }

const faq = {
  salary: { question: 'Əməkhaqqını göstərim?', answer: 'Arayışı istəyən yer gəlirinizi soruşursa, “Göstərilsin” seçin. Soruşmursa, göstərməyə bilərsiniz.', stems: ['əməkhaqqı', 'maaş', 'gəlir'] },
  change: { question: 'Sonra dəyişə bilərəm?', answer: 'Bəli. Təsdiq edənə qədər bitmiş addımın yanındakı “Dəyiş” düyməsini basın.', stems: ['dəyiş', 'düzəl', 'səhv'] },
  form: { question: 'Ümumi, yoxsa ünvanlı?', answer: 'Ünvanlı arayışda onu verəcəyiniz yer göstərilir. Ümumi arayışda konkret yer olmur.', stems: ['ümumi', 'ünvanlı', 'forma'] },
  other: { question: 'Təyinatım siyahıda yoxdur', answer: '“Digər” seçin və davam edin.', stems: ['təyinat', 'digər'] },
  embassy: { question: 'Səfirliyim siyahıda yoxdur', answer: 'Təqdimat formasında “Ümumi” seçin, onda səfirlik soruşulmur.', stems: ['səfirli', 'konsul'] },
  phone: { question: 'Nömrəni necə yazım?', answer: '050 123 45 67 və ya +994 50 123 45 67. Hər ikisi düzgündür.', stems: ['nömrə', 'telefon', '994'] },
  email: { question: 'E-poçt mütləqdir?', answer: 'Xeyr. Yalnız əlaqə nömrəsi mütləqdir.', stems: ['poçt', 'mail'] },
  download: { question: 'Arayışı haradan götürüm?', answer: 'Təsdiq edəndən sonra “Arayışı yüklə” düyməsi görünəcək.', stems: ['yüklə', 'haradan', 'götür', 'pdf'] },
  ready: { question: 'Hazır arayışınız var', answer: `${readyCertificate.until} tarixinədək etibarlıdır. Uyğundursa, yenisinə ehtiyac yoxdur.`, stems: ['hazır', 'köhnə', 'əvvəlki', 'etibarlı'] },
} satisfies Record<string, Faq>

/** The narrower questions first: "e-poçtu dəyişmək" is about changing, "səfirlik" is not about the form. */
export const answers: Faq[] = [faq.change, faq.email, faq.phone, faq.embassy, faq.salary, faq.form, faq.other, faq.download, faq.ready]

export function helpFor(now: Situation): PanelContext {
  switch (now.step) {
    case 'terkib': {
      if (now.withSalary) return { id: 'maasla', title: 'Əməkhaqqınız görünəcək', note: now.salary ? `Arayışda aylıq ${now.salary} yazılacaq.` : 'Aylıq məbləğ arayışda yazılacaq.', faq: [faq.salary, faq.change] }
      if (now.withSalary === false) return { id: 'maassiz', title: 'Əməkhaqqınız görünməyəcək', note: 'Aylıq məbləğ arayışda yazılmayacaq.', faq: [faq.salary, faq.change] }
      if (now.stuck) return { id: 'terkib-ilisib', title: 'Seçim etmək çətindir?', note: 'Səhv seçsəniz, sonra dəyişə bilərsiniz.', tip: faq.salary }
      return {
        id: 'addimlar',
        title: 'Arayış 4 addımdır',
        note: 'Hər addımda yanınızdayam, sualınız olsa, yazın.',
        steps: {
          current: 1,
          items: [
            { title: 'Tərkib', note: 'Əməkhaqqı görünsün, ya yox' },
            { title: 'Təyinat', note: 'Nə üçün və hara' },
            { title: 'Əlaqə', note: 'Nömrənizi yazırsınız' },
            { title: 'Təsdiq', note: 'Yoxlayıb təsdiqləyirsiniz' },
          ],
        },
        faq: [faq.salary, faq.change],
      }
    }
    case 'teyinat': {
      const { purpose, addressed, recipient, stuck } = now
      if (!purpose) {
        return stuck
          ? { id: 'teyinat-ilisib', title: 'Təyinatı tapa bilmirsiniz?', note: 'Arayışı nə üçün istədiklərini xatırlayın.', tip: faq.other, faq: [faq.form] }
          : { id: 'teyinat', title: 'Arayış nə üçündür?', note: 'Təyinatı, sonra təqdimat formasını seçin.', faq: [faq.other, faq.form] }
      }
      if (addressed === undefined) return { id: 'forma', title: 'İndi formanı seçin', note: 'Arayışı hara verəcəyinizi bilirsinizsə, “Ünvanlı” seçin.', tip: stuck ? faq.form : undefined, faq: stuck ? undefined : [faq.form] }
      if (addressed && !recipient.trim()) {
        const visa = purpose === 'viza'
        if (stuck) {
          return {
            id: 'yer-ilisib',
            title: visa ? 'Səfirliyi tapa bilmirsiniz?' : 'Qurumun adını bilmirsiniz?',
            note: 'Ümumi arayış seçsəniz, yer göstərmək lazım deyil.',
            action: { label: 'Ümumi seç', onClick: now.onGeneral },
            tip: faq.form,
          }
        }
        return { id: visa ? 'sefirlik' : 'qurum', title: 'Hara verəcəksiniz?', note: visa ? 'Ölkənin adını yazın, sonra siyahıdan seçin.' : 'Qurumun adını yazın.', faq: visa ? [faq.embassy, faq.form] : [faq.form] }
      }
      return { id: 'teyinat-tamam', title: 'Bu addım hazırdır', note: 'Növbəti addımda əlaqə nömrənizi yazacaqsınız.', faq: [faq.form, faq.change] }
    }
    case 'elaqe': {
      if (now.wrongPhone) {
        const { off } = readPhone(now.phone)
        return {
          id: `nomre${off}`,
          title: (
            <>
              Nömrədə <span className={s.debt}>{Math.abs(off)} rəqəm</span> {off < 0 ? 'çatmır' : 'artıqdır'}
            </>
          ),
          note: '+994-dən sonra 9 rəqəm olmalıdır.',
          tip: faq.phone,
        }
      }
      if (now.wrongEmail) {
        return {
          id: 'poct',
          title: 'E-poçt ünvanı yarımçıqdır',
          note: 'Ünvan ad@example.com şəklində olmalıdır.',
          action: { label: 'E-poçtsuz davam et', onClick: now.onNoEmail },
          tip: faq.email,
        }
      }
      if (now.stuck) return { id: 'elaqe-ilisib', title: 'Nömrəni yazmaqda kömək edim?', note: 'Yalnız nömrə kifayətdir, e-poçtu boş qoya bilərsiniz.', tip: faq.phone }
      return { id: 'elaqe', title: 'Əlaqə nömrənizi yazın', note: 'E-poçt istəyə bağlıdır.', faq: [faq.phone, faq.email] }
    }
    case 'tesdiq':
      return { id: 'tesdiq', title: 'Son addım qaldı', note: 'Məlumatları yoxlayın, sonra təsdiq edin.', faq: [faq.change, faq.download] }
    case 'hazir':
      return {
        id: 'hazir',
        title: 'Hər şey hazırdır',
        note: 'Arayışı indi yükləyə bilərsiniz.',
        links: [
          { label: 'Yeni arayış al', href: certificateHref },
          { label: 'Əvvəlki arayışlarım', href: certificatesHref },
          { label: 'Əmək müqavilələrim', href: contractsHref },
        ],
      }
  }
}
