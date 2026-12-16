// Genera los textos para pegar en LinkedIn a partir de src/data, sin agregar nada.
// Cada dato sale tal cual de la data; los únicos textos propios del script son los
// nombres de las secciones de LinkedIn (Titular, Acerca de, ...).
// Uso: npm run linkedin  ->  escribe perfil/linkedin.es.md y perfil/linkedin.en.md
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')

// Vite carga los archivos TypeScript de la data sin compilar el sitio.
const vite = await createServer({ root: raiz, logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' })
const data = await vite.ssrLoadModule('/src/data/index.ts')
await vite.close()

const secciones = {
  es: { titular: 'Titular', acerca: 'Acerca de', aviso: 'Generado desde src/data con `npm run linkedin`. No lo edites a mano: cambia la data y vuelve a generarlo.' },
  en: { titular: 'Headline', acerca: 'About', aviso: 'Generated from src/data with `npm run linkedin`. Do not edit by hand: change the data and generate it again.' },
}

function generar(idioma) {
  const s = secciones[idioma]
  const { experiencia, habilidades, formacion } = data.contenido[idioma]
  const l = []
  l.push(`# LinkedIn · ${data.nombre}`, '', `> ${s.aviso}`, '')
  l.push(`## ${s.titular}`, '', data.contenido[idioma].rol, '')
  l.push(`## ${s.acerca}`, '', data.contenido[idioma].sobreMi, '')

  l.push(`## ${experiencia.titulo}`, '')
  // LinkedIn muestra primero el empleo más reciente.
  for (const e of [...experiencia.items].reverse()) {
    l.push(`### ${e.cargo} · ${e.empresa}`, '')
    l.push(`${e.inicio} – ${e.fin ?? experiencia.actual} · ${e.lugar}`, '')
    l.push(e.resumen, '')
    for (const logro of e.logros) l.push(`- ${logro}`)
    l.push('')
  }

  l.push(`## ${habilidades.titulo}`, '')
  for (const capa of habilidades.capas) l.push(`- ${capa.nombre}: ${capa.items.join(' · ')}`)
  l.push(`- ${habilidades.tambien}: ${habilidades.otras.join(' · ')}`, '')

  l.push(`## ${formacion.educacionTitulo}`, '')
  for (const h of formacion.educacion) l.push(`- ${h.anio} · ${h.texto}`)
  l.push('', `## ${formacion.certificacionesTitulo}`, '')
  for (const h of formacion.certificaciones) l.push(`- ${h.anio} · ${h.texto}`)
  l.push('', `## ${formacion.idiomasTitulo}`, '', formacion.idiomas, '')
  return l.join('\n')
}

await mkdir(join(raiz, 'perfil'), { recursive: true })
for (const idioma of ['es', 'en']) {
  const archivo = join('perfil', `linkedin.${idioma}.md`)
  await writeFile(join(raiz, archivo), generar(idioma))
  console.log(`linkedin: ${archivo}`)
}
