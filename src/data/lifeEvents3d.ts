import type { Tone } from './home'
import aileQurma from '../assets/life-events-3d/aile-qurma.png'
import aliTehsil from '../assets/life-events-3d/ali-tehsil.png'
import avtomobilAlisi from '../assets/life-events-3d/avtomobil-alisi.png'
import elillik from '../assets/life-events-3d/elillik.png'
import evAlisi from '../assets/life-events-3d/ev-alisi.png'
import herbiXidmet from '../assets/life-events-3d/herbi-xidmet.png'
import iseQebul from '../assets/life-events-3d/ise-qebul.png'
import mektebeQebul from '../assets/life-events-3d/mektebe-qebul.png'
import pensiya from '../assets/life-events-3d/pensiya.png'
import saglamliq from '../assets/life-events-3d/saglamliq.png'
import sexsiyyetVesiqesi from '../assets/life-events-3d/sexsiyyet-vesiqesi.png'
import usaqDogulmasi from '../assets/life-events-3d/usaq-dogulmasi.png'
import xariceSeyahet from '../assets/life-events-3d/xarice-seyahet.png'
import yasayisYeri from '../assets/life-events-3d/yasayis-yerinin-deyismesi.png'

/**
 * 3D life-event art (Home V-5, V-6), from the user's set "Heyat-hadiseleri-3D-ikonlar" (png-1024, resized
 * to 320px), matched to our events by meaning. In the Web UI Kit as `.illustration / life events` (7187:1822)
 * and `.illustration / life events no-bg` (7191:3342).
 * No 3D art: "Sosial yardım alıram" (keeps its outline icon). Unused from the set: "Biznesin açılması",
 * "Yaxınının itkisi". Shared art: stroller (Uşaq gözləyirəm / Uşağım dünyaya gəldi), moving box
 * (Kirayə ev tuturam / Azərbaycana köçürəm), ID card (Sürücülük / Şəxsiyyət vəsiqəsi).
 */
export const lifeEvent3d: Record<string, string> = {
  'Uşaq gözləyirəm': usaqDogulmasi,
  'Uşağım məktəbə gedir': mektebeQebul,
  'Ali məktəbə qəbul oldum': aliTehsil,
  'Ailə qururam': aileQurma,
  'Avtomobil alıram': avtomobilAlisi,
  'Ev alıram': evAlisi,
  'Kirayə ev tuturam': yasayisYeri,
  'Sürücülük vəsiqəsi alıram': sexsiyyetVesiqesi,
  'İşə düzəlirəm': iseQebul,
  'Uşağım dünyaya gəldi': usaqDogulmasi,
  'Təqaüdə çıxıram': pensiya,
  'Əlillik statusu alıram': elillik,
  'Həkimə müraciət edirəm': saglamliq,
  'Xaricə səyahət edirəm': xariceSeyahet,
  'Azərbaycana köçürəm': yasayisYeri,
  'Şəxsiyyət vəsiqəsi alıram': sexsiyyetVesiqesi,
  'Hərbi xidmətə gedirəm': herbiXidmet,
}

/** Circle colour of the kit's `.illustration / life events` (monochrome=no) where it differs from the event's own tone. */
export const lifeEventKitTone: Record<string, Tone> = {
  'Uşaq gözləyirəm': 'teal',
  'Uşağım dünyaya gəldi': 'teal',
  'Uşağım məktəbə gedir': 'blue',
  'Azərbaycana köçürəm': 'green',
  'Şəxsiyyət vəsiqəsi alıram': 'orange',
}

/** Kit `.illustration / life events`: the art is 226 in a 256 box, 15 from every edge, fitted. */
export const lifeEventArtBox = { top: '5.86%', left: '5.86%', width: '88.28%', height: '88.28%', objectFit: 'contain' } as const
