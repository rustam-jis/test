import iconCar from '../assets/cabinet/icons/car-front-24.svg'
import iconFile from '../assets/cabinet/icons/file-check-24.svg'
import iconShield from '../assets/cabinet/icons/shield-alert-24.svg'
import iconBulb from '../assets/cabinet/icons/lightbulb-24.svg'
import type { LozengeType } from '../components/Lozenge/Lozenge'
import { cabinetBase } from '../lib/cabinetPath'
import { bankCards, mainCard, paidHistoryHref, paymentsHref, utilitiesHref } from './cabinetPayments'
import { documentsBase } from './documents'
import { answerFor, searchCatalog } from './search'

/*
 * GovAI (Figma website section 318:64920): what the assistant can answer and prepare.
 * Demo script in place of the real assistant; replace `replyTo` and `requests` with its API.
 * A request is only shown until the citizen confirms it: nothing is sent before that.
 */

export const govAiHref = `${cabinetBase}/govai`
export const govAiHistoryHref = `${govAiHref}/tarixce`
export const chatHref = (id: string) => `${govAiHref}?sohbet=${id}`
/** Opens a new chat with this question already asked. */
export const askHref = (question: QuestionId) => `${govAiHref}?sual=${question}`

/* ── Söhbətin hissələri ───────────────────────────────── */

export const chatIcons = { car: iconCar, file: iconFile, shield: iconShield, bulb: iconBulb }
export type ChatIcon = keyof typeof chatIcons

export type RequestId = 'etibarname' | 'sigorta' | 'cerime' | 'arayis'

/** Pieces of an answer; plain data, so a chat can be stored. */
export type Block =
  | { type: 'text'; text: string }
  | { type: 'steps'; items: string[] }
  /** The sample bill with the subscriber code marked. */
  | { type: 'bill' }
  | { type: 'link'; icon: ChatIcon; title: string; note: string; href: string }
  /** GovAI offers to do it. `ask` — sent as the citizen's own words; `href` — do it yourself; neither — put the offer away. */
  | { type: 'offer'; title: string; note: string; primary: { label: string; ask: string }; secondary: { label: string; href?: string } }
  | { type: 'sources'; items: string[] }
  | { type: 'request'; request: RequestId; values: Record<string, string>; confirmed?: boolean }
  | { type: 'result'; title: string; note: string; status: { label: string; type: LozengeType }; action: { label: string; href: string } }

export type Message = { from: 'user'; text: string } | { from: 'ai'; blocks: Block[]; /** Shown under "Düşünürəm..." */ working: string; /** Thumbs and copy under the answer. */ feedback?: boolean }

export type ChatStatus = 'waiting' | 'done'

/** What the history row shows. */
export type ChatSummary = { title: string; note: string; icon: ChatIcon; status?: ChatStatus }

export type Reply = { message: Message; summary: ChatSummary }

/* ── Müraciətlər ──────────────────────────────────────── */

const inDays = (days: number) => new Date(Date.now() + days * 86_400_000)
const inMonths = (months: number) => {
  const date = new Date()
  date.setMonth(date.getMonth() + months)
  return date
}
const format = (date: Date) => [date.getDate(), date.getMonth() + 1, date.getFullYear()].map((n) => String(n).padStart(2, '0')).join('.')

const INSURANCE_DAYS = 12
const BMW = 'BMW 330i · 10-AB-123'
const GUNAY = 'Günay Məmmədova · Həyat yoldaşı'

/** "Günaya da bildiriş göndərildi" */
const toWhom: Record<string, string> = {
  [GUNAY]: 'Günaya',
  'Nazilə Məmmədova · Ana': 'Naziləyə',
  'Rauf Məmmədov · Ata': 'Raufa',
}

export type RequestField = { id: string; label: string; /** The first is what GovAI fills in; several can be chosen from in "Düzəliş et". */ options: string[] }

type Request = {
  title: string
  icon: ChatIcon
  ready: string
  fields: RequestField[]
  confirm: string
  working: string
  /** The row in the history while it waits. */
  waiting: string
  /** `status` — how the chat stands in the history; none while the agency still works on it. */
  done: (values: Record<string, string>) => { note: string; status?: ChatStatus; blocks: Block[] }
}

const insuranceOffer: Block = {
  type: 'offer',
  title: `BMW 330i-nin sığortası ${INSURANCE_DAYS} günə bitir`,
  note: 'Yeniləmə müraciətini də hazırlaya bilərəm.',
  primary: { label: 'Sığortanı yenilə', ask: 'Avtomobil sığortasını yenilə' },
  secondary: { label: 'Sonra' },
}

export const requests: Record<RequestId, Request> = {
  etibarname: {
    title: 'Avtomobil etibarnaməsi',
    icon: 'car',
    ready: 'Etibarnaməni hazırladım. Məlumatları yoxlayın, düzgündürsə təsdiqləyin.',
    fields: [
      { id: 'avtomobil', label: 'Avtomobil', options: [BMW, 'Mercedes Benz E-Class 220i · 77-UD-365'] },
      { id: 'kime', label: 'Kimə verilir', options: Object.keys(toWhom) },
      { id: 'selahiyyet', label: 'Səlahiyyət', options: ['İdarə etmək', 'İdarə etmək və DYP-də təmsil etmək'] },
      { id: 'muddet', label: 'Müddət', options: [`1 il · ${format(inMonths(12))}-dək`, `6 ay · ${format(inMonths(6))}-dək`, `3 il · ${format(inMonths(36))}-dək`] },
    ],
    confirm: 'Təsdiqlə və imzala',
    working: 'Etibarnamə rəqəmsal imza ilə təsdiqlənir',
    waiting: 'Etibarnamə hazırdır, təsdiqinizi gözləyir',
    done: ({ avtomobil, kime, muddet }) => ({
      note: 'Etibarnamə təsdiqləndi və Sənədlər bölməsinə əlavə olundu',
      status: 'done',
      blocks: [
        { type: 'text', text: `Hazırdır. Etibarnamə təsdiqləndi və Sənədlər bölməsinə əlavə olundu. ${toWhom[kime]} da bildiriş göndərildi.` },
        {
          type: 'result',
          title: `Etibarnamə · ${avtomobil}`,
          note: `${kime.split(' · ')[0]} · ${muddet.split(' · ')[1]}`,
          status: { label: 'Hazırdır', type: 'positive' },
          action: { label: 'Sənədə bax', href: `${documentsBase}/etibarnameler` },
        },
        ...(avtomobil === BMW ? [insuranceOffer] : []),
      ],
    }),
  },
  sigorta: {
    title: 'Avtomobil sığortası',
    icon: 'shield',
    ready: 'Yeniləmə müraciətini hazırladım. Məlumatları yoxlayın, düzgündürsə təsdiqləyin.',
    fields: [
      { id: 'avtomobil', label: 'Avtomobil', options: [BMW] },
      { id: 'nov', label: 'Sığorta növü', options: ['Avtomobilin icbari sığortası'] },
      { id: 'baslama', label: 'Başlama tarixi', options: [format(inDays(INSURANCE_DAYS + 1))] },
      { id: 'muddet', label: 'Müddət', options: ['1 il', '6 ay'] },
      { id: 'haqq', label: 'Sığorta haqqı', options: ['Ödənişdən əvvəl göstəriləcək'] },
    ],
    confirm: 'Təsdiqlə',
    working: 'Müraciət qeydə alınır',
    waiting: 'Yeniləmə müraciəti hazırdır, təsdiqinizi gözləyir',
    done: ({ avtomobil, muddet }) => ({
      note: 'Yeniləmə müraciəti qəbul olundu',
      blocks: [
        { type: 'text', text: 'Yeniləmə müraciətiniz qəbul olundu. Sığorta haqqı hesablananda bildiriş alacaqsınız, ödənişi özünüz təsdiqləyəcəksiniz.' },
        {
          type: 'result',
          title: `Sığorta · ${avtomobil}`,
          note: `Avtomobilin icbari sığortası · ${muddet}`,
          status: { label: 'İcrada', type: 'warning' },
          action: { label: 'Müraciətə bax', href: `${cabinetBase}/tarixce` },
        },
      ],
    }),
  },
  cerime: {
    title: 'DYP cəriməsi',
    icon: 'car',
    ready: 'Ödənişi hazırladım. Məlumatları yoxlayın, düzgündürsə təsdiqləyin.',
    fields: [
      { id: 'cerime', label: 'Cərimə', options: ['DYP cəriməsi · 05.12.2026'] },
      { id: 'avtomobil', label: 'Avtomobil', options: [BMW] },
      { id: 'mebleg', label: 'Məbləğ', options: ['80.00 ₼'] },
      { id: 'kart', label: 'Kart', options: [mainCard, ...bankCards].map((card) => `${card.bank} **${card.last4}`) },
    ],
    confirm: 'Təsdiqlə və ödə',
    working: 'Ödəniş aparılır',
    waiting: '80.00 ₼ ödəniş hazırdır, təsdiqinizi gözləyir',
    done: ({ mebleg, kart }) => ({
      note: `${mebleg} ödənildi`,
      status: 'done',
      blocks: [
        { type: 'text', text: 'Ödəniş tamamlandı. Cərimə bağlandı.' },
        {
          type: 'result',
          title: `DYP cəriməsi · ${mebleg}`,
          note: `10-AB-123 · ${kart}`,
          status: { label: 'Ödənilib', type: 'positive' },
          action: { label: 'Ödənişlərə bax', href: paidHistoryHref },
        },
        insuranceOffer,
      ],
    }),
  },
  arayis: {
    title: 'İş yerinə dair arayış',
    icon: 'file',
    ready: 'Arayışı hazırladım. Məlumatları yoxlayın, düzgündürsə təsdiqləyin.',
    fields: [
      { id: 'isyeri', label: 'İş yeri', options: ['Kapital Bank ASC'] },
      { id: 'vezife', label: 'Vəzifə', options: ['İnsan resursları üzrə baş mütəxəssis'] },
      { id: 'yer', label: 'Təqdim olunacaq yer', options: ['Səfirlik', 'Bank', 'Digər qurum'] },
      { id: 'dil', label: 'Arayışın dili', options: ['Azərbaycan dili', 'İngilis dili'] },
    ],
    confirm: 'Təsdiqlə',
    working: 'Arayış hazırlanır',
    waiting: 'Arayış hazırdır, təsdiqinizi gözləyir',
    done: ({ isyeri, yer, dil }) => ({
      note: `${isyeri} üçün arayış hazırlandı`,
      status: 'done',
      blocks: [
        { type: 'text', text: 'Hazırdır. Arayış Sənədlər bölməsinə əlavə olundu.' },
        {
          type: 'result',
          title: `İş yerinə dair arayış · ${isyeri}`,
          note: `${yer} · ${dil}`,
          status: { label: 'Hazırdır', type: 'positive' },
          action: { label: 'Sənədə bax', href: `${documentsBase}/arayislar` },
        },
      ],
    }),
  },
}

const prepared = (request: RequestId): Reply => {
  const { ready, fields, icon, title, waiting } = requests[request]
  return {
    message: {
      from: 'ai',
      working: 'Məlumatlar profilinizdən götürülür',
      blocks: [
        { type: 'text', text: ready },
        { type: 'request', request, values: Object.fromEntries(fields.map((field) => [field.id, field.options[0]])) },
      ],
    },
    summary: { title, note: waiting, icon, status: 'waiting' },
  }
}

/* ── Cavablar ─────────────────────────────────────────── */

const answer = (summary: ChatSummary, working: string, blocks: Block[]): Reply => ({ message: { from: 'ai', working, blocks, feedback: true }, summary })

const powerOfAttorney = answer({ title: 'Avtomobil üçün etibarnamə', note: 'Etibarnamənin onlayn verilməsini izah etdim', icon: 'car' }, 'Uyğun xidmətlər və avtomobilləriniz yoxlanılır', [
  { type: 'text', text: 'Etibarnaməni mygov-da onlayn verə bilərsiniz. Avtomobili, etibarnaməni alan şəxsi və müddəti seçin, sonra rəqəmsal imza ilə təsdiqləyin.' },
  { type: 'link', icon: 'car', title: 'Nəqliyyat vasitəsindən istifadə üçün etibarnamənin verilməsi', note: 'Uyğun xidmət · Onlayn', href: `${documentsBase}/etibarnameler` },
  {
    type: 'offer',
    title: 'İstəyirsinizsə, sizin yerinizə hazırlayım',
    note: 'Məlumatları profilinizdən götürürəm. Siz təsdiqləməyincə heç nə göndərilmir.',
    primary: { label: 'Mənim yerimə hazırla', ask: 'BMW üçün Günaya 1 illik etibarnamə hazırla' },
    secondary: { label: 'Özüm dolduracağam', href: `${documentsBase}/etibarnameler` },
  },
  { type: 'sources', items: ['Ədliyyə Nazirliyi', 'Xidmət təsviri'] },
])

const subscriberCode = answer({ title: 'Abonent kodunun tapılması', note: 'Kodun qəbzdə harada olduğunu göstərdim', icon: 'bulb' }, 'Kommunal hesablarınız yoxlanılır', [
  { type: 'text', text: 'Abonent kodu kommunal qəbzin yuxarı hissəsində, 10 rəqəmlə yazılır. Əlinizdə qəbz yoxdursa, əvvəl ödədiyiniz hesabların kodları Şablonlarım bölməsində saxlanılıb.' },
  { type: 'bill' },
  { type: 'link', icon: 'bulb', title: 'Kommunal ödənişlər', note: 'Təchizatçını seçin və kodu yazın', href: utilitiesHref },
])

const powerOfAttorneyCancel = answer({ title: 'Etibarnamənin ləğv edilməsi', note: 'Etibarnaməni vaxtından əvvəl necə ləğv etmək olar', icon: 'car' }, 'Etibarnamələriniz yoxlanılır', [
  { type: 'text', text: 'Verdiyiniz etibarnaməni müddəti bitməmiş ləğv edə bilərsiniz. Etibarnamələr bölməsində sənədi açın və ləğv müraciətini seçin.' },
  { type: 'link', icon: 'file', title: 'Etibarnamələr', note: 'Verdiyiniz və sizə verilən etibarnamələr', href: `${documentsBase}/etibarnameler` },
])

/** Questions that other pages ask with one click (`askHref`), in the citizen's words. */
export const questions = {
  etibarname: 'Avtomobili sürmək üçün etibarnaməni necə verə bilərəm?',
  sigorta: 'Avtomobil sığortasını yenilə',
  cerime: 'DYP cəriməsini ödə',
  arayis: 'İş yerinə dair arayış hazırla',
  'abonent-kodu': 'Abonent kodunu haradan tapım?',
}
export type QuestionId = keyof typeof questions

const shorten = (text: string) => (text.length > 60 ? `${text.slice(0, 59).trimEnd()}…` : text)

/** Finds the answer by the words of the question. */
export function replyTo(question: string): Reply {
  const text = question.toLocaleLowerCase('az')
  const has = (...stems: string[]) => stems.some((stem) => text.includes(stem))
  const doIt = has('hazırla', 'yenilə', 'ödə', 'yerimə')

  if (has('etibarnam')) return has('ləğv') ? powerOfAttorneyCancel : doIt ? prepared('etibarname') : powerOfAttorney
  if (has('sığorta')) return prepared('sigorta')
  if (has('cərim')) return prepared('cerime')
  if (has('abonent')) return subscriberCode
  if (has('arayış') && has('iş yer', 'səfirl')) return prepared('arayis')

  const found = answerFor(question, searchCatalog(question))
  const summary: ChatSummary = { title: shorten(question), note: found.service ? found.service.title : 'Uyğun xidmət tapılmadı', icon: 'file' }
  if (!found.service) {
    return answer(summary, 'Uyğun xidmətlər axtarılır', [
      { type: 'text', text: 'Bu sual üzrə uyğun xidmət tapmadım. Sualı başqa sözlərlə yazın və ya bütün xidmətlərə baxın.' },
      { type: 'link', icon: 'file', title: 'Məlumatlar və xidmətlər', note: 'Bütün kateqoriyalar', href: `${cabinetBase}/xidmetler` },
    ])
  }
  return answer(summary, 'Uyğun xidmətlər axtarılır', [
    { type: 'text', text: found.text },
    { type: 'steps', items: found.steps },
    { type: 'link', icon: 'file', title: found.service.title, note: found.service.online ? 'Uyğun xidmət · Onlayn' : 'Uyğun xidmət', href: '#' },
    { type: 'sources', items: found.sources },
  ])
}

/** After "Təsdiqlə": what was done. */
export function confirmed(request: RequestId, values: Record<string, string>): Reply {
  const { title, icon, working, done } = requests[request]
  const { note, status, blocks } = done(values)
  return { message: { from: 'ai', working, blocks, feedback: true }, summary: { title, note, icon, status } }
}

/* ── Boş söhbət ───────────────────────────────────────── */

/** Chips under the field: a click writes the question, the citizen can change it before sending. */
export const starters = [
  { label: 'Arayış', question: questions.arayis },
  { label: 'Etibarnamə', question: questions.etibarname },
  { label: 'Ərizə', question: 'Pensiya üçün ərizəni necə verə bilərəm?' },
  { label: 'Ödəniş', question: questions.cerime },
]

export const tasks: { question: QuestionId; icon: ChatIcon; accent: 'orange' | 'red' | 'purple'; title: string; note: string }[] = [
  { question: 'sigorta', icon: 'shield', accent: 'orange', title: 'Avtomobil sığortasını yenilə', note: `10-AB-123 · ${INSURANCE_DAYS} gün qalıb` },
  { question: 'cerime', icon: 'car', accent: 'red', title: 'DYP cəriməsini ödə', note: '80.00 ₼ · güzəşt müddəti bitir' },
  { question: 'arayis', icon: 'file', accent: 'purple', title: 'İş yeri arayışı hazırla', note: 'Kapital Bank ASC' },
]

/** The strip on Ana səhifə (kit `GovAI / suggestion`). */
export const suggestion = {
  title: `Avtomobil sığortanız ${INSURANCE_DAYS} günə bitir. Yeniləməni hazırlayım?`,
  note: '10-AB-123 · Siz təsdiqləməyincə heç nə göndərilmir',
  action: 'Hazırla',
  href: askHref('sigorta'),
}

/* ── Söhbət tarixçəsi (nümunə) ────────────────────────── */

export type ChatGroup = 'Bu gün' | 'Dünən' | 'Son 7 gün' | 'Daha əvvəl'
export type StoredChat = ChatSummary & { id: string; group: ChatGroup; time: string; messages: Message[] }

const ask = (text: string): Message => ({ from: 'user', text })

/** A chat in which the request was confirmed. */
function finished(request: RequestId, question: string): Message[] {
  const { message } = prepared(request)
  if (message.from === 'user') return []
  const blocks = message.blocks.map((block) => (block.type === 'request' ? { ...block, confirmed: true } : block))
  const filled = blocks.find((block) => block.type === 'request')
  return [ask(question), { ...message, blocks }, confirmed(request, filled?.type === 'request' ? filled.values : {}).message]
}

const talk = (question: string, text: string, icon: ChatIcon = 'file'): Message[] => [
  ask(question),
  answer({ title: '', note: '', icon }, '', [{ type: 'text', text }]).message,
]

export const sampleChats: StoredChat[] = [
  { id: 'n1', group: 'Bu gün', time: '14:32', title: 'Avtomobil üçün etibarnamə', note: 'Etibarnamə təsdiqləndi və Sənədlər bölməsinə əlavə olundu', icon: 'car', status: 'done', messages: finished('etibarname', 'BMW üçün Günaya 1 illik etibarnamə hazırla') },
  { id: 'n2', group: 'Bu gün', time: '11:05', title: 'DYP cəriməsinin ödənilməsi', note: '80.00 ₼ ödəniş hazırdır, təsdiqinizi gözləyir', icon: 'car', status: 'waiting', messages: [ask(questions.cerime), prepared('cerime').message] },
  { id: 'n3', group: 'Bu gün', time: '09:48', title: 'Uşaq puluna görə arayış', note: 'Arayış üçün hansı məlumatların lazım olduğunu izah etdim', icon: 'file', messages: talk('Uşaq puluna görə arayış almaq istəyirəm', 'Arayış üçün uşağın doğum haqqında şəhadətnaməsinin məlumatları və müavinəti alan valideynin FİN-i lazımdır. Hər ikisi profilinizdə varsa, əlavə sənəd yükləmirsiniz.') },
  { id: 'n4', group: 'Dünən', time: '17:20', title: 'İş yeri arayışı', note: 'Kapital Bank ASC üçün arayış hazırlandı', icon: 'file', status: 'done', messages: finished('arayis', questions.arayis) },
  { id: 'n5', group: 'Dünən', time: '10:14', title: 'Şəxsiyyət vəsiqəsinin dəyişdirilməsi', note: 'Müraciət qaydası və dövlət rüsumu barədə məlumat', icon: 'file', messages: [ask('Şəxsiyyət vəsiqəsini necə dəyişə bilərəm?'), replyTo('Şəxsiyyət vəsiqəsi').message] },
  { id: 'n6', group: 'Son 7 gün', time: '25 dekabr', title: 'Avtomobil sığortasının yenilənməsi', note: '10-AB-123 üçün sığorta müddəti və qiymətlər', icon: 'shield', messages: talk('Avtomobilimin sığortası nə vaxt bitir?', 'BMW 330i (10-AB-123) avtomobilinizin icbari sığortasının vaxtı bitmək üzrədir. İstəsəniz, yeniləmə müraciətini hazırlaya bilərəm.') },
  { id: 'n7', group: 'Son 7 gün', time: '24 dekabr', title: 'Əmlak vergisinin hesablanması', note: 'Verginin necə hesablandığını izah etdim', icon: 'file', messages: talk('Əmlak vergisi necə hesablanır?', 'Mənzilin vergisi sahəsinə və yerləşdiyi əraziyə görə hesablanır. Hesablanmış məbləğ hazır olanda Ödənişlər bölməsində görünür.') },
  { id: 'n8', group: 'Son 7 gün', time: '22 dekabr', title: 'Ünvan qeydiyyatının dəyişdirilməsi', note: 'Lazım olan sənədlərin siyahısı', icon: 'file', messages: talk('Yeni ünvanda qeydiyyata düşmək üçün nə lazımdır?', 'Şəxsiyyət vəsiqəniz və yeni mənzilin çıxarışı lazımdır. Mənzil başqasına məxsusdursa, sahibinin razılığı da tələb olunur.') },
  { id: 'n9', group: 'Daha əvvəl', time: '3 dekabr', title: 'Etibarnamənin ləğv edilməsi', note: 'Etibarnaməni vaxtından əvvəl necə ləğv etmək olar', icon: 'car', messages: [ask('Etibarnaməni vaxtından əvvəl ləğv etmək olar?'), powerOfAttorneyCancel.message] },
]

/* ── GovAI köməkçi ────────────────────────────────────── */

export type AssistantContent = { question: string; note: string; action: { label: string; href: string }; links: { label: string; href: string }[] }

/** What the assistant asks in a section (kit frame 7325:149 has the texts for all twelve; the rest have no page in the cabinet yet). */
export const assistants = {
  mesgulluq: {
    question: 'Səfirliyə arayış lazımdır?',
    note: 'İş yerinə dair arayışı sizin yerinizə hazırlaya bilərəm.',
    action: { label: 'Arayışı hazırla', href: askHref('arayis') },
    links: [
      { label: 'Müqaviləni imzala', href: `${documentsBase}/muqavileler/m-114900` },
      { label: 'Əməkhaqqı kartını dəyiş', href: '#' },
      { label: 'Əmək pensiyasını hesabla', href: '#' },
    ],
  },
  kommunal: {
    question: 'Abonent kodunu tapa bilmirsiniz?',
    note: 'Kod kommunal qəbzin yuxarı hissəsindədir. Birlikdə tapaq.',
    action: { label: 'Kodu tapaq', href: askHref('abonent-kodu') },
    links: [
      { label: 'Borclarıma bax', href: paymentsHref },
      { label: 'Ödəniş tarixçəsi', href: paidHistoryHref },
      { label: 'İstehlakçının adını dəyiş', href: '#' },
    ],
  },
} satisfies Record<string, AssistantContent>
export type AssistantId = keyof typeof assistants
