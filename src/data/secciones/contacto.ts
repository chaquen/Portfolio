// Llamado final a contactarme. El enlace sale de enlaces.linkedin en sitio.ts.
import type { Contacto, PorIdioma } from '../tipos'

export const contacto: PorIdioma<Contacto> = {
  es: {
    titulo: 'Contacto',
    texto: '¿Tienes un proyecto o una oportunidad en mente?',
    boton: 'Escríbeme por LinkedIn',
  },
  en: {
    titulo: 'Contact',
    texto: 'Have a project or an opportunity in mind?',
    boton: 'Message me on LinkedIn',
  },
}
