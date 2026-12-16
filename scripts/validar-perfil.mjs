// Revisa que perfil.md (el texto para LinkedIn) siga coincidiendo con src/data,
// que es la fuente. perfil.md puede ser más corto (LinkedIn limita caracteres),
// pero no puede decir algo distinto ni faltarle algo. Si no coincide, el build falla.
// Corre después de `vite build --ssr`, porque lee los datos ya compilados.
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const { presentacion, empleos, habilidades, formacion } = await import(join(raiz, 'build-ssr', 'entry-server.js'))
const md = await readFile(join(raiz, 'perfil.md'), 'utf8')

// Límites de LinkedIn para un perfil personal.
const LIMITE = { titular: 220, acercaDe: 2600, experiencia: 2000 }

const errores = []
const error = (texto) => errores.push(texto)

// Parte perfil.md en secciones "## Título" y devuelve sus líneas sin vacías.
const secciones = {}
let actual = null
for (const linea of md.split('\n')) {
  const t = linea.match(/^## (.+)$/)
  if (t) { actual = t[1].trim(); secciones[actual] = []; continue }
  if (actual && linea.trim()) secciones[actual].push(linea.trim())
}
const seccion = (nombre) => {
  if (!secciones[nombre]) { error(`Falta la sección "## ${nombre}".`); return [] }
  return secciones[nombre]
}
const vinetas = (lineas) => lineas.filter((l) => l.startsWith('- ')).map((l) => l.slice(2))

const igualLista = (nombre, esperado, encontrado) => {
  if (esperado.length !== encontrado.length) error(`${nombre}: src/data tiene ${esperado.length} y perfil.md tiene ${encontrado.length}.`)
  esperado.forEach((e, i) => {
    if (encontrado[i] !== undefined && encontrado[i] !== e) error(`${nombre}, línea ${i + 1}:\n    src/data:  ${e}\n    perfil.md: ${encontrado[i]}`)
  })
}

const es = (seccionData) => seccionData.es

// Titular y Acerca de: iguales al sitio.
const titular = seccion('Titular').join(' ')
if (titular !== es(presentacion).rol) error(`Titular distinto al rol del sitio:\n    src/data:  ${es(presentacion).rol}\n    perfil.md: ${titular}`)
if (titular.length > LIMITE.titular) error(`Titular: ${titular.length} caracteres, LinkedIn permite ${LIMITE.titular}.`)
const acercaDe = seccion('Acerca de').join('\n')
if (acercaDe !== es(presentacion).sobreMi) error('Acerca de: no es igual a "sobreMi" de src/data/secciones/presentacion.ts.')
if (acercaDe.length > LIMITE.acercaDe) error(`Acerca de: ${acercaDe.length} caracteres, LinkedIn permite ${LIMITE.acercaDe}.`)

// Experiencia: mismos empleos y en el mismo orden (del más reciente al más antiguo).
// Cada logro se reconoce por su etiqueta ("Liderazgo técnico:") o, si no tiene, por su inicio.
const clave = (logro) => {
  const etiqueta = logro.match(/^([^:.]{1,40}):\s/)
  return etiqueta ? etiqueta[1] : logro.slice(0, 40)
}
const bloques = []
for (const linea of seccion('Experiencia')) {
  if (linea.startsWith('### ')) bloques.push({ titulo: linea.slice(4), lineas: [] })
  else if (bloques.length) bloques.at(-1).lineas.push(linea)
}
const trabajos = [...empleos].reverse().map(es)
if (trabajos.length !== bloques.length) error(`Experiencia: src/data tiene ${trabajos.length} empleos y perfil.md tiene ${bloques.length}.`)
trabajos.forEach((t, i) => {
  const b = bloques[i]
  const titulo = `${t.cargo} · ${t.empresa}`
  if (!b) return
  if (b.titulo !== titulo) { error(`Experiencia ${i + 1}: se esperaba "### ${titulo}" y está "### ${b.titulo}".`); return }
  const fechas = `${t.inicio} – ${t.fin ?? 'Actual'} · ${t.lugar}`
  if (b.lineas[0] !== fechas) error(`${titulo}: la línea de fechas debe ser "${fechas}".`)
  const resumen = b.lineas.find((l, j) => j > 0 && !l.startsWith('- '))
  if (resumen && !t.resumen.startsWith(resumen.replace(/\.$/, ''))) error(`${titulo}: el resumen no sale del resumen de src/data.`)
  const logros = vinetas(b.lineas)
  igualLista(`${titulo} (logros, por etiqueta)`, t.logros.map(clave), logros.map(clave))
  const largo = [resumen, ...logros.map((l) => `- ${l}`)].filter(Boolean).join('\n').length
  if (largo > LIMITE.experiencia) error(`${titulo}: ${largo} caracteres, LinkedIn permite ${LIMITE.experiencia}. Acorta los logros en perfil.md.`)
})

// Habilidades, educación, certificaciones e idiomas: iguales al sitio.
const h = es(habilidades)
igualLista('Habilidades', [...h.capas.map((c) => `${c.nombre}: ${c.items.join(' · ')}`), `${h.tambien}: ${h.otras.join(' · ')}`], vinetas(seccion('Habilidades')))
const f = es(formacion)
const hitos = (lista) => lista.map((x) => `${x.anio} · ${x.texto}`)
igualLista('Educación', hitos(f.educacion), vinetas(seccion(f.educacionTitulo)))
igualLista('Cursos y certificaciones', hitos(f.certificaciones), vinetas(seccion(f.certificacionesTitulo)))
const idiomas = seccion(f.idiomasTitulo).join(' ')
if (idiomas !== f.idiomas) error(`Idiomas:\n    src/data:  ${f.idiomas}\n    perfil.md: ${idiomas}`)

if (errores.length) {
  console.error(`\nperfil.md no coincide con src/data (${errores.length}):\n`)
  for (const e of errores) console.error(`  - ${e}`)
  console.error('\nsrc/data es la fuente: corrige perfil.md para que diga lo mismo (puede ser más corto).\n')
  process.exit(1)
}
console.log('validar-perfil: perfil.md coincide con src/data')
