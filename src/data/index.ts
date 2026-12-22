// Punto único de consulta de los datos del sitio.
// Cada sección vive en su propio archivo dentro de secciones/; aquí solo se juntan.
// Desde cualquier parte del código: import { contenido, presentacion, empleos } from './data'
import { contacto } from './secciones/contacto'
import { cv } from './secciones/cv'
import { enfoque } from './secciones/enfoque'
import { empleos, experiencia } from './secciones/experiencia'
import { formacion } from './secciones/formacion'
import { habilidades } from './secciones/habilidades'
import { interfaz } from './secciones/interfaz'
import { presentacion } from './secciones/presentacion'
import { proyectos } from './secciones/proyectos'
import type { Idioma } from './sitio'
import type { Contenido } from './tipos'

export * from './sitio'
export type * from './tipos'
export { contacto, cv, empleos, enfoque, experiencia, formacion, habilidades, interfaz, presentacion, proyectos }

const armar = (idioma: Idioma): Contenido => ({
  ...interfaz[idioma],
  ...presentacion[idioma],
  enfoque: enfoque[idioma],
  experiencia: experiencia[idioma],
  habilidades: habilidades[idioma],
  proyectos: proyectos[idioma],
  formacion: formacion[idioma],
  contacto: contacto[idioma],
})

// El contenido completo por idioma, tal como lo usa el sitio.
export const contenido: Record<Idioma, Contenido> = { es: armar('es'), en: armar('en') }
