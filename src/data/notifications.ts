import { cabinetBase } from '../lib/cabinetPath'
import { documentsBase } from './documents'

import iconReady from '../assets/cabinet/icons/file-check-corner-24.svg'
import iconQuery from '../assets/cabinet/icons/file-search-corner-24.svg'
import iconNews from '../assets/cabinet/icons/megaphone-24.svg'
import iconFine from '../assets/cabinet/icons/receipt-text-24.svg'
import iconSecurity from '../assets/cabinet/icons/shield-alert-24.svg'

/*
 * Bildirişlər (Figma page "Bildirişlər" 524:1089, after the mobile app's `bildirişlər` 1038:34709).
 * Demo data; replace with the cabinet API. Spelling fixed from the app: "təstiq" → "təsdiq", "sorğulamışdır" → "sorğulanıb".
 */

export const notificationsHref = `${cabinetBase}/bildirisler`

export type NotificationCategory = 'sexsi' | 'muracietler' | 'yenilikler' | 'xeberler' | 'odenisler'

export const notificationTabs: { id: 'hamisi' | NotificationCategory; label: string }[] = [
  { id: 'hamisi', label: 'Hamısı' },
  { id: 'sexsi', label: 'Şəxsi' },
  { id: 'muracietler', label: 'Sənəd müraciətləri' },
  { id: 'yenilikler', label: 'Yeniliklər' },
  { id: 'xeberler', label: 'Xəbərlər' },
  { id: 'odenisler', label: 'Ödənişlər' },
]

export type CitizenNotification = {
  id: string
  category: NotificationCategory
  icon: string
  title: string
  text: string
  /** The full message shown when the notification is opened. */
  body: string
  date: string
  time: string
  /** Unread when the cabinet first opens. */
  unread?: boolean
  action?: { label: string; href: string }
}

export const allNotifications: CitizenNotification[] = [
  {
    id: 'sorgu-2',
    category: 'sexsi',
    icon: iconQuery,
    title: 'Məlumatlarınız sorğulanıb',
    text: 'Kapital Bank ASC məşğulluq məlumatlarınızı sorğulayıb.',
    body: 'Hörmətli Namiq Məmmədov, Kapital Bank ASC məşğulluq məlumatlarınızı sorğulayıb.',
    date: '16 dekabr 2026',
    time: '20:00',
    unread: true,
  },
  {
    id: 'muqavile',
    category: 'muracietler',
    icon: iconReady,
    title: 'Sənədiniz təsdiq gözləyir',
    text: 'Əmək müqaviləniz imza üçün təsdiq gözləyir.',
    body: 'Kapital Bank ASC sizinlə “İnsan resursları üzrə qrup rəhbəri” vəzifəsi üçün əmək müqaviləsi bağlayıb. Müqavilə imzanızı gözləyir.',
    date: '16 dekabr 2026',
    time: '15:30',
    unread: true,
    action: { label: 'İmzaya keç', href: `${cabinetBase}/xidmetler/mesgulluq/m-114900` },
  },
  {
    id: 'cerime',
    category: 'odenisler',
    icon: iconFine,
    title: 'Cərimənin güzəşt müddəti bitir',
    text: '12343567 nömrəli cərimənizin güzəşt müddəti bitmək üzrədir.',
    body: '12343567 nömrəli DYP cəriməsinin güzəşt müddəti bitmək üzrədir. Müddət bitənədək ödəsəniz, güzəşt tətbiq olunacaq.',
    date: '16 dekabr 2026',
    time: '10:15',
    unread: true,
    action: { label: 'Ödəniş et', href: '#' },
  },
  {
    id: 'arayis',
    category: 'muracietler',
    icon: iconReady,
    title: 'Sənədiniz hazırdır',
    text: 'İş yerinə dair arayış üzrə 2026-101450 nömrəli müraciətiniz uğurla icra edilib.',
    body: 'İş yerinə dair arayış üzrə 2026-101450 nömrəli müraciətiniz uğurla icra edilib. Arayış “Sənədlərim” bölməsindədir.',
    date: '12 oktyabr 2026',
    time: '20:00',
    action: { label: 'Sənədə bax', href: `${documentsBase}/arayislar/r-101450` },
  },
  {
    id: 'sorgu-1',
    category: 'sexsi',
    icon: iconQuery,
    title: 'Məlumatlarınız sorğulanıb',
    text: 'Kapital Bank ASC məşğulluq məlumatlarınızı sorğulayıb.',
    body: 'Hörmətli Namiq Məmmədov, Kapital Bank ASC məşğulluq məlumatlarınızı sorğulayıb.',
    date: '12 oktyabr 2026',
    time: '16:40',
  },
  {
    id: 'qarabag',
    category: 'yenilikler',
    icon: iconNews,
    title: 'Yeni xidmət',
    text: 'Qarabağa səfər icazəsini artıq mygov üzərindən ala bilərsiniz.',
    body: 'Qarabağa səfər icazəsini artıq mygov üzərindən ala bilərsiniz.',
    date: '12 oktyabr 2026',
    time: '12:00',
  },
  {
    id: 'tehlukesizlik',
    category: 'xeberler',
    icon: iconSecurity,
    title: 'Elektron təhlükəsizlik xidməti xəbərdarlıq edir',
    text: 'Telegram və WhatsApp hesablarınızı qorumaq üçün ikimərhələli təsdiqləməni aktiv edin.',
    body: 'Telegram və WhatsApp hesablarınızı qorumaq üçün ikimərhələli təsdiqləməni aktiv edin.',
    date: '12 oktyabr 2026',
    time: '09:20',
  },
]
