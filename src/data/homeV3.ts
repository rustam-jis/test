import photoAvtomobil from '../assets/v2/photo-avtomobil.png'
import photoOvlad from '../assets/v2/photo-ovlad.png'
import photoAile from '../assets/v2/photo-aile.png'
import photoMezun from '../assets/v2/photo-mezun.png'
import photoEv from '../assets/v2/photo-4.png'
import photoTeqaud from '../assets/v2/photo-teqaud.png'

import carFront from '../assets/icons/v3/car-front-16.svg'
import baby from '../assets/icons/v3/baby-16.svg'
import heart from '../assets/icons/v3/heart-16.svg'
import graduationCap from '../assets/icons/v3/graduation-cap-16.svg'
import keyRound from '../assets/icons/v3/key-round-16.svg'
import armchair from '../assets/icons/v3/armchair-16.svg'

/* ── Həyat hadisələri slayderi (Figma 326:8696) ───────── */

export type LifeStory = {
  title: string
  /** Kit `chips` label + 16px icon in the top-left corner. */
  tag: string
  icon: string
  description: string
  photo: string
  href: string
}

export const lifeStories: LifeStory[] = [
  {
    title: 'Avtomobil aldım',
    tag: 'Nəqliyyat',
    icon: carFront,
    description: 'Qeydiyyat, sığorta, nömrə nişanı · 8 xidmət',
    photo: photoAvtomobil,
    href: '#',
  },
  {
    title: 'Övladım dünyaya gəldi',
    tag: 'Ailə',
    icon: baby,
    description: 'Doğum şəhadətnaməsi, müavinət · 6 xidmət',
    photo: photoOvlad,
    href: '#',
  },
  {
    title: 'Ailə qururam',
    tag: 'Ailə',
    icon: heart,
    description: 'Nikahın qeydiyyatı, soyad dəyişikliyi · 5 xidmət',
    photo: photoAile,
    href: '#',
  },
  {
    title: 'Məzun oldum',
    tag: 'Təhsil',
    icon: graduationCap,
    description: 'Diplomun tanınması, işə qəbul · 7 xidmət',
    photo: photoMezun,
    href: '#',
  },
  {
    title: 'Ev aldım',
    tag: 'Əmlak',
    icon: keyRound,
    description: 'Mülkiyyət hüququ, kommunal abunəlik · 9 xidmət',
    photo: photoEv,
    href: '#',
  },
  {
    title: 'Təqaüdə çıxıram',
    tag: 'Sosial',
    icon: armchair,
    description: 'Pensiya təyinatı, kalkulyator · 6 xidmət',
    photo: photoTeqaud,
    href: '#',
  },
]
