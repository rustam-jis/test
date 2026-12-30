import type { Faq, PanelContext } from '../../../components/GovAi/GovAiPanel'
import { formatManat } from '../../../data/cabinet'
import { MAX_AMOUNT, paidHistoryHref, templateHref, utilitiesHref, type Identification, type Template } from '../../../data/cabinetPayments'
import { ReceiptHint } from './ReceiptHint'
import s from './Payments.module.css'

export const steps = ['Abonent', 'Məbləğ', 'Kart']

/** What is going on in the payment; the panel's words follow from it. */
export type Situation =
  | { step: 'abonent'; identification: Identification; stuck: boolean; notFound: boolean; /** A saved code that differs from the typed one by a slip. */ meant?: Template; onMeant: (template: Template) => void }
  | { step: 'mebleg'; debt: number; amount: number }
  | { step: 'kart'; newCard: boolean }
  | { step: 'hazir' }

const faq = {
  code: { question: 'Abonent kodu haradadır?', answer: 'Kod kommunal qəbzin yuxarı hissəsində, “Abonent kodu” sətrində yazılır. 10 rəqəmdən ibarətdir.', stems: ['kod', 'abonent'] },
  noBill: { question: 'Qəbz əlimdə deyil', answer: 'Bu təchizatçıya əvvəl ödəmisinizsə, kod “Şablon abonent kodları” siyahısında görünür. Siyahı yoxdursa, kodu təchizatçıdan soruşun.', stems: ['qəbz əlim', 'qəbz yox', 'qəbzim yox', 'itir'] },
  more: { question: 'Borcdan artıq ödəsəm?', answer: 'Artıq ödənilən məbləğ növbəti ayın hesabına keçirilir.', stems: ['artıq', 'çox ödə'] },
  fee: { question: 'Komissiya varmı?', answer: 'Xeyr. Komissiya 0.00 ₼-dir, yazdığınız məbləğ tam olaraq hesaba keçir.', stems: ['komissiya', 'faiz'] },
  when: { question: 'Ödəniş nə vaxt görünür?', answer: 'Ödəniş dərhal qeydə alınır, 1 iş günü ərzində təchizatçının hesabında əks olunur.', stems: ['nə vaxt', 'neçə gün'] },
  safe: { question: 'Kart məlumatlarım qorunur?', answer: 'Bəli. Ödəniş 3D Secure ilə qorunur, kart məlumatları şifrələnmiş şəkildə saxlanılır.', stems: ['təhlükəsiz', 'qorun', 'secure', 'şifrə'] },
  test: { question: '0,10 ₼ niyə silinir?', answer: 'Yeni kartın sizə aid olduğunu yoxlamaq üçün. Məbləğ balansınıza geri qaytarılır.', stems: ['0,10', '0.10', 'silin', 'qəpik'] },
  receipt: { question: 'Qəbzi haradan götürüm?', answer: 'Ödəniş bitəndə “Qəbzi yüklə” düyməsini basın. Ödənişin özü Ödəniş tarixçəsində qalır.', stems: ['qəbz', 'çek'] },
} satisfies Record<string, Faq>

/** The narrower questions first: "qəbz yoxdur" is not about the receipt. */
export const answers: Faq[] = [faq.noBill, faq.test, faq.more, faq.fee, faq.when, faq.safe, faq.receipt, faq.code]

export function helpFor(now: Situation): PanelContext {
  switch (now.step) {
    case 'abonent': {
      const { identification, meant } = now
      const isCode = identification.kind === 'kod'
      const visual = isCode ? <ReceiptHint /> : undefined
      if (now.notFound && meant) {
        return {
          id: 'oxsar',
          title: 'Rəqəmi səhv yazmısınız?',
          note: `Yazdığınız kod şablonunuzdakı ${meant.name} koduna çox oxşayır: ${meant.number}.`,
          action: { label: 'Bu kodla davam et', onClick: () => now.onMeant(meant) },
        }
      }
      if (now.notFound) {
        return {
          id: 'tapilmadi',
          title: isCode ? 'Bu kodla abonent tapmadım' : 'Bu nömrə ilə müraciət tapmadım',
          note: isCode ? 'Kodu qəbzdəki ilə rəqəm-rəqəm tutuşdurun. Təchizatçının və identifikasiya tipinin düz seçildiyini də yoxlayın.' : 'Nömrəni yenidən yoxlayın. Abonent kodunu bilirsinizsə, identifikasiya tipini dəyişib onunla ödəyə bilərsiniz.',
          visual,
        }
      }
      if (now.stuck) {
        return {
          id: 'ilisib',
          title: isCode ? 'Deyəsən, kodu tapa bilmirsiniz' : 'Deyəsən, nömrəni tapa bilmirsiniz',
          note: isCode ? 'Qəbzin yuxarı hissəsinə baxın, kod bu yerdə yazılır.' : 'Abonent kodunu bilirsinizsə, identifikasiya tipini dəyişib onunla ödəyə bilərsiniz.',
          visual,
          tip: isCode ? faq.noBill : undefined,
        }
      }
      return {
        id: 'addimlar',
        title: 'Ödəniş 3 addımdır',
        note: 'Hər addımda yanınızdayam, sualınız olsa, yazın.',
        steps: {
          current: 1,
          items: [
            { title: identification.field, note: 'Abonenti və borcu tapırıq' },
            { title: 'Məbləğ', note: 'Borcu və ya istədiyiniz qədər' },
            { title: 'Kart', note: 'Seçib təsdiqləyirsiniz' },
          ],
        },
        faq: isCode ? [faq.code, faq.noBill] : undefined,
      }
    }
    case 'mebleg': {
      const { debt, amount } = now
      const questions = [faq.more, faq.fee, faq.when]
      if (amount > MAX_AMOUNT) return { id: 'limit', title: 'Məbləğ limitdən çoxdur', note: `Bir dəfəyə ən çoxu ${formatManat(MAX_AMOUNT)} ödəmək olur. Qalanını ayrıca ödəyə bilərsiniz.`, faq: questions }
      // In qəpik: 34.10 − 34 is not 0.1 in floating point
      const left = Math.round(debt * 100) - Math.round(amount * 100)
      if (debt > 0 && amount > 0 && left > 0) return { id: 'az', title: 'Borcun bir hissəsini ödəyirsiniz', note: `Bu ödənişdən sonra ${formatManat(left / 100)} borc qalacaq.`, faq: questions }
      if (debt > 0 && left < 0) return { id: 'cox', title: 'Borcdan artıq ödəyirsiniz', note: `Artıq ${formatManat(-left / 100)} növbəti ayın hesabına keçəcək.`, faq: questions }
      if (debt > 0) return { id: 'borc', title: <>Borcunuz <span className={s.debt}>{formatManat(debt)}</span></>, note: amount > 0 ? 'Bu məbləği yazdım. Az və ya çox ödəmək istəsəniz, dəyişin.' : 'Ödəmək istədiyiniz məbləği yazın.', faq: questions }
      return { id: 'borcsuz', title: 'Borcunuz yoxdur', note: 'İstəsəniz, növbəti ay üçün qabaqcadan ödəyə bilərsiniz.', faq: [faq.fee, faq.when] }
    }
    case 'kart':
      return now.newCard
        ? { id: 'yeni-kart', title: 'Yeni kart əlavə edirsiniz', note: 'Kart yadda qalacaq, növbəti dəfə yenidən yazmayacaqsınız.', faq: [faq.test, faq.safe] }
        : { id: 'kart', title: 'Son addım qaldı', note: 'Kartı və məbləği yoxlayın, sonra ödəyin.', faq: [faq.safe, faq.when, faq.receipt] }
    case 'hazir':
      return {
        id: 'hazir',
        title: 'Hər şey hazırdır',
        note: 'Ödəniş 1 iş günü ərzində təchizatçının hesabında əks olunacaq.',
        links: [
          { label: 'Başqa kommunal ödə', href: utilitiesHref },
          { label: 'Ödəniş tarixçəsi', href: paidHistoryHref },
        ],
      }
  }
}

const listFaq = {
  which: { question: 'Hansı təchizatçını seçim?', answer: 'Qaz üçün Azəriqaz, işıq üçün Azərişıq, su üçün Azərsu, istilik üçün Azəristiliktəchizat. Lift və MTK haqqı Mənzil-kommunal xidmətlərindədir.', stems: ['hansı', 'təchizatçı', 'qaz', 'işıq', 'istilik', 'lift', 'mtk'] },
  noBill: { ...faq.noBill, answer: 'Əvvəl ödədiyiniz hesabların kodu öz təchizatçısının altında yazılıb. Orada yoxdursa, kodu təchizatçıdan soruşun.' },
} satisfies Record<string, Faq>

export const utilitiesAnswers: Faq[] = [listFaq.noBill, ...answers.filter((item) => item !== faq.noBill), listFaq.which]

/** Kommunal's list: what is owed, then how to choose. */
export function utilitiesHelp(templates: Template[]): PanelContext {
  const owed = templates.filter(({ debt }) => debt)
  const total = owed.reduce((sum, { debt = 0 }) => sum + debt, 0)
  const questions = {
    faq: [listFaq.which, faq.code, listFaq.noBill],
    links: [{ label: 'Ödəniş tarixçəsi', href: paidHistoryHref }],
  }
  if (owed.length === 0) {
    return templates.length > 0
      ? { id: 'borcsuz', title: 'Kommunal borcunuz yoxdur', note: 'Saxladığınız hesabların hamısı ödənilib.', ...questions }
      : { id: 'secim', title: 'Kimə ödəyirsiniz?', note: 'Təchizatçını seçin, sonra abonent kodunu yazın.', ...questions }
  }
  const [first] = owed
  return {
    id: 'borc',
    title: <>Borcunuz <span className={s.debt}>{formatManat(total)}</span></>,
    note: owed.length === 1 ? `${first.name} hesabı ödəniş gözləyir.` : `${owed.length} hesab ödəniş gözləyir: ${owed.map(({ name }) => name).join(', ')}.`,
    action: owed.length === 1 ? { label: `${first.name} üçün ödə`, onClick: () => window.location.assign(templateHref(first)) } : undefined,
    ...questions,
  }
}
