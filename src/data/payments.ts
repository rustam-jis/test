import type { IllustrationLayer } from './home'
import { govLogos } from './homeV2'
import gerb from '../assets/logos/gerb.png'
import ayna from '../assets/logos/gov/ayna.png'
import xin from '../assets/logos/gov/xin.png'
import bakcell from '../assets/logos/corporate/bakcell.png'
import baktelecom from '../assets/logos/corporate/baktelecom.png'
import birbank from '../assets/logos/corporate/birbank.png'
import nar from '../assets/logos/corporate/nar.png'

/*
 * Home V-6 payments block. Providers come from Figma "Ödənişlər · Kataloq (qonaq)" (284:4524,
 * "Xidmət təminatçıları"); "Dövlət rüsumları" is a category there; "Vergilər", "Notariat rüsumları" and
 * "Konsulluq rüsumları" are added by us.
 * Corporate logos are the kit's `.logo / corporate` (3770:23502): full-bleed squares that cover the whole tile.
 * `box` is the margin the kit's `.logo / government` variant leaves around the emblem.
 */

export type Payment = { name: string; href: string; logo: IllustrationLayer }

const corporate = (src: string): IllustrationLayer => ({
  src,
  img: { inset: 0, width: '100%', height: '100%' },
})

/* Utilities, mobile, internet and bank; then state payments. Phones show the first 12 (kit layout=mobile). */
export const payments: Payment[] = [
  { name: 'Azəriqaz', href: '#', logo: govLogos.azeriqaz },
  { name: 'Azərişıq', href: '#', logo: govLogos.azerisiqRibbon },
  { name: 'Azərsu', href: '#', logo: govLogos.azersu },
  { name: 'Bakcell', href: '#', logo: corporate(bakcell) },
  { name: 'Nar', href: '#', logo: corporate(nar) },
  { name: 'Baktelecom', href: '#', logo: corporate(baktelecom) },
  { name: 'Birbank kredit', href: '#', logo: corporate(birbank) },
  { name: 'DYP cərimələri', href: '#', logo: govLogos.din },
  { name: 'AYNA cərimələri', href: '#', logo: { src: ayna, img: { left: '17.68%', top: '13.6%', width: '174.06%', height: '72.8%' } } },
  { name: 'Dövlət rüsumları', href: '#', logo: { src: gerb, box: '6.25%', img: { inset: 0, width: '100%', height: '100%', objectFit: 'contain' } } },
  { name: 'Vergilər', href: '#', logo: govLogos.iqtisadiyyat },
  { name: 'Notariat rüsumları', href: '#', logo: { ...govLogos.edliyye, box: '8.2%' } },
  { name: 'Konsulluq rüsumları', href: '#', logo: { src: xin, box: '9.38%', img: { left: '-15.25%', top: '-12.87%', width: '129.14%', height: '129.14%' } } },
  { name: 'Sosial sığorta', href: '#', logo: govLogos.dsmf },
]
