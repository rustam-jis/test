import type { CSSProperties } from 'react'
import type { LogoLayer } from '../components/Avatar/Avatar'

import logoDin from '../assets/logos/gov/din.png'
import logoEdliyye from '../assets/logos/gov/edliyye.png'
import logoDsmf from '../assets/logos/gov/dsmf.png'
import logoMudafie from '../assets/logos/gov/mudafie.png'
import logoEesmn from '../assets/logos/gov/eesmn.png'
import logoRinn from '../assets/logos/gov/rinn.png'
import logoIqtisadiyyat from '../assets/logos/gov/iqtisadiyyat.png'
import logoSehiyye from '../assets/logos/gov/sehiyye.png'
import logoAzeriqaz from '../assets/logos/gov/azeriqaz.png'
import logoAzerisiq from '../assets/logos/gov/azerisiq.png'
import logoAzersu from '../assets/logos/gov/azersu.svg'
import logoAyna from '../assets/logos/gov/ayna.png'

/*
 * Citizen Website · Əsas səhifə V-2 (Figma "Opsiya 7 — Desktop · Səma hero + 3D kartlar", 347:8224).
 * Logo crops are the `.logo / government` image transforms, relative to the avatar.
 */

const fill: CSSProperties = { inset: 0, width: '100%', height: '100%' }

export const govLogos = {
  din: { src: logoDin, img: { left: '27.27%', top: '18.19%', width: '45.94%', height: '62.21%' } },
  edliyye: { src: logoEdliyye, img: { left: '12.5%', top: '8.42%', width: '75%', height: '82.36%' } },
  dsmf: { src: logoDsmf, box: '8.98%', img: { ...fill, objectFit: 'cover' } },
  mudafie: { src: logoMudafie, img: { left: '20.47%', top: '15.33%', width: '59.53%', height: '74.34%' } },
  azeriqaz: { src: logoAzeriqaz, box: '8.59%', img: { left: '-93.75%', top: '2.57%', width: '287.5%', height: '167.82%' } },
  aynaRibbon: {
    src: logoAyna,
    img: { left: '17.56%', top: '17.97%', width: '153.17%', height: '64.06%' },
    patch: '25.78% 0 25.78% 89.84%',
  },
  azerisiqRibbon: { src: logoAzerisiq, img: { left: '3.46%', top: '3.33%', width: '93.36%', height: '93.36%' } },
  azerisiq: { src: logoAzerisiq, img: fill },
  eesmn: { src: logoEesmn, img: { left: '-1.25%', top: '8.14%', width: '331.25%', height: '85%' } },
  azersu: { src: logoAzersu, box: '41.9% 13.67% 42.3% 13.55%', img: fill },
  rinn: { src: logoRinn, box: '9.77%', img: { left: '-15.29%', top: '9.8%', width: '128.94%', height: '130.1%' } },
  iqtisadiyyat: { src: logoIqtisadiyyat, box: '11.72%', img: { left: '5.4%', top: '5.4%', width: '88.38%', height: '88.38%' } },
  sehiyye: { src: logoSehiyye, box: '8.98%', img: { left: '8.94%', top: '8.64%', width: '83.33%', height: '83.33%' } },
} satisfies Record<string, LogoLayer>

/* ── Qurumlar lenti ───────────────────────────────────── */

export const ribbonAgencies: { name: string; logo: LogoLayer }[] = [
  { name: 'Daxili İşlər Nazirliyi', logo: govLogos.din },
  { name: 'Ədliyyə Nazirliyi', logo: govLogos.edliyye },
  { name: 'DSMF', logo: govLogos.dsmf },
  { name: 'Azəriqaz', logo: govLogos.azeriqaz },
  { name: 'Müdafiə Nazirliyi', logo: govLogos.mudafie },
  { name: 'AYNA', logo: govLogos.aynaRibbon },
  { name: 'Azərişıq', logo: govLogos.azerisiqRibbon },
  { name: 'Əmək və Sosial Müdafiə Nazirliyi', logo: govLogos.eesmn },
  { name: 'Azərsu', logo: govLogos.azersu },
]

/* ── 3D kart qövsü: utility bills card ─────────────────── */

export const utilityBills: { name: string; amount: string; logo: LogoLayer }[] = [
  { name: 'Azəriqaz', amount: '24,60 ₼', logo: govLogos.azeriqaz },
  { name: 'Azərişıq', amount: '18,30 ₼', logo: govLogos.azerisiq },
  { name: 'Azərsu', amount: '6,10 ₼', logo: govLogos.azersu },
]

/** Pensiya kalkulyatoru bars (px); the last one is highlighted. */
export const pensionBars = [30, 44, 38, 58, 50, 72, 92]

/* ── Rəqəmlərlə mygov ─────────────────────────────────── */

/** kart · qurumlar avatars (369:10470): DİN, RİNN, İqtisadiyyat, Səhiyyə */
export const statsAgencyLogos: LogoLayer[] = [govLogos.din, govLogos.rinn, govLogos.iqtisadiyyat, govLogos.sehiyye]
