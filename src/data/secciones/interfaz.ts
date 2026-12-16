// Textos fijos de la interfaz: menú, accesibilidad, cajetín y pie de página.
import type { Interfaz, PorIdioma } from '../tipos'

export const interfaz: PorIdioma<Interfaz> = {
  es: {
    nav: { enfoque: 'Enfoque', experiencia: 'Experiencia', habilidades: 'Habilidades', proyectos: 'Proyectos', formacion: 'Formación', contacto: 'Contacto' },
    saltar: 'Saltar al contenido',
    menu: 'Menú',
    idioma: 'Idioma',
    ceja: 'Plano Nº 01 · Ingeniería de software',
    cajetin: { autor: 'Autor', oficio: 'Oficio', oficioValor: '10+ años · IA', escala: 'Escala' },
    pie: 'Hecho con React y Vite.',
  },
  en: {
    nav: { enfoque: 'Approach', experiencia: 'Experience', habilidades: 'Skills', proyectos: 'Projects', formacion: 'Education', contacto: 'Contact' },
    saltar: 'Skip to content',
    menu: 'Menu',
    idioma: 'Language',
    ceja: 'Drawing Nº 01 · Software engineering',
    cajetin: { autor: 'Author', oficio: 'Craft', oficioValor: '10+ years · AI', escala: 'Scale' },
    pie: 'Built with React and Vite.',
  },
}
