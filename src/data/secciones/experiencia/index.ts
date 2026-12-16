// Sección "Experiencia": un archivo por empleo. Para agregar uno nuevo,
// crea su archivo aquí y súmalo a la lista "empleos" en orden cronológico.
import type { Idioma } from '../../sitio'
import type { PorIdioma, SeccionExperiencia } from '../../tipos'
import { bigPass } from './big-pass'
import { freelance } from './freelance'
import { rgcActiva } from './rgc-activa'

export { bigPass, freelance, rgcActiva }

// Del más antiguo al más reciente, igual que la línea de tiempo del sitio.
export const empleos = [freelance, bigPass, rgcActiva]

const items = (idioma: Idioma) => empleos.map((empleo) => empleo[idioma])

export const experiencia: PorIdioma<SeccionExperiencia> = {
  es: {
    titulo: 'Experiencia',
    escala: 'escala: 1 columna = 1 año',
    actual: 'Actual',
    hoy: 'Hoy',
    verLogros: 'Ver logros',
    cota: '10+ años de oficio',
    items: items('es'),
  },
  en: {
    titulo: 'Experience',
    escala: 'scale: 1 column = 1 year',
    actual: 'Current',
    hoy: 'Today',
    verLogros: 'See highlights',
    cota: '10+ years of craft',
    items: items('en'),
  },
}
