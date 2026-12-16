// Datos fijos del sitio: identidad, enlaces y GitHub. No dependen del idioma.
export type Idioma = 'es' | 'en'

export const nombre = 'Edgar Adrián Guzmán Vargas'
export const anioInicio = 2015

// Dirección pública del sitio: se usa en canonical, hreflang, sitemap y llms.txt.
export const sitioUrl = 'https://portfolio-adrian-guzman-s-projects.vercel.app'

export const rutas: Record<Idioma, string> = { es: '/', en: '/en/' }

export const enlaces = {
  linkedin: 'https://www.linkedin.com/in/eaguzmanv',
  github: 'https://github.com/chaquen',
}

export const usuarioGithub = 'chaquen'

// Si algún repo tiene este topic en GitHub, solo se muestran los que lo tengan.
export const topicPortafolio = 'portafolio'

// Repos que nunca se muestran en la sección de proyectos.
export const reposExcluidos = ['chaquen', 'Portfolio']
