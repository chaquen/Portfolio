// Textos de la sección "Proyectos". La lista de repos se carga sola desde GitHub
// (ver usuarioGithub, topicPortafolio y reposExcluidos en sitio.ts).
import type { PorIdioma, Proyectos } from '../tipos'

export const proyectos: PorIdioma<Proyectos> = {
  es: {
    titulo: 'Proyectos',
    nota: 'en vivo desde github.com/chaquen',
    intro: 'Proyectos personales donde exploro arquitectura, datos e IA. Esta lista se actualiza sola desde GitHub.',
    verCodigo: 'Ver código',
    verSitio: 'Ver sitio',
    cargando: 'Cargando proyectos desde GitHub…',
    error: 'No pude cargar los proyectos en este momento.',
    verTodos: 'Ver todos mis repositorios en GitHub',
    actualizado: 'Actualizado',
    meses: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  },
  en: {
    titulo: 'Projects',
    nota: 'live from github.com/chaquen',
    intro: 'Personal projects where I explore architecture, data and AI. This list updates itself from GitHub.',
    verCodigo: 'View code',
    verSitio: 'View site',
    cargando: 'Loading projects from GitHub…',
    error: 'I could not load the projects right now.',
    verTodos: 'See all my repositories on GitHub',
    actualizado: 'Updated',
    meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
}
