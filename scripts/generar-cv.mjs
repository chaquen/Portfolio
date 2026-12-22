// Genera la hoja de vida en PDF, de una página, con los datos de src/data.
// El contacto (teléfono|correo|ciudad) llega por CV_CONTACTO o por el archivo cv.local:
// nunca se guarda en el repositorio, que es público. Corre después de `vite build --ssr`.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const { cv, empleos, enlaces, formacion, nombre } = await import(pathToFileURL(join(raiz, 'build-ssr', 'entry-server.js')).href)

const fallar = (texto) => { console.error(`generar-cv: ${texto}`); process.exit(1) }

const local = join(raiz, 'cv.local')
const linea = process.env.CV_CONTACTO?.trim() || (existsSync(local) ? (await readFile(local, 'utf8')).trim() : '')
const contacto = linea.split('|').map((x) => x.trim())
if (contacto.length !== 3 || contacto.some((x) => !x)) {
  fallar('falta el contacto. Escribe "teléfono|correo|ciudad" en cv.local o en el secreto CV_CONTACTO.')
}
const [telefono, correo, ciudad] = contacto

const chrome = [
  process.env.CHROME,
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((ruta) => ruta && existsSync(ruta))
if (!chrome) fallar('no encontré Google Chrome. Indica su ruta en la variable CHROME.')

const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// "Etiqueta: texto" sale con la etiqueta en negrita.
const vineta = (s) => {
  const m = s.match(/^([^:.]{1,40}):\s+(.+)$/s)
  return `<li>${m ? `<b>${e(m[1])}:</b> ${e(m[2])}` : e(s)}</li>`
}
const lista = (items) => `<ul>${items.join('')}</ul>`
const hito = (h) => `<li>${e(h.texto)}${/^\d{4}$/.test(h.anio) ? ` (${h.anio})` : ''}</li>`

const f = formacion.es
const trabajos = [...empleos].reverse().map((x) => x.es)
const mayus = (s) => e(s.toLocaleUpperCase('es'))
const [n1, n2, ...apellidos] = nombre.split(' ')
// Pesos fijos y no la fuente variable: así el texto del PDF queda seleccionable y legible para los ATS.
const fuentes = (await Promise.all([300, 400, 700].map(async (peso) => {
  const datos = await readFile(join(raiz, `node_modules/@fontsource/inter/files/inter-latin-${peso}-normal.woff2`))
  return `@font-face { font-family: Inter; font-weight: ${peso}; src: url(data:font/woff2;base64,${datos.toString('base64')}) format('woff2'); }`
}))).join('\n')

const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><title>${e(nombre)} · Hoja de vida</title>
<style>
${fuentes}
@page { size: A4; margin: 0; }
/* Espaciado corto entre letras: con más de 1px, los lectores de PDF (ATS) separan las letras de los títulos. */
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Inter, sans-serif; color: #3a3a3a; font-size: 7.7pt; line-height: 1.32; width: 210mm; -webkit-print-color-adjust: exact; }
.page { display: flex; min-height: 296.9mm; }
.left { width: 128mm; padding: 0 9mm 5mm 12mm; }
.right { width: 82mm; background: #f4f4f4; padding: 0 9mm 5mm 8mm; border-left: 1px solid #e2e2e2; }
.head-l { background: #f4f4f4; margin: 0 -9mm 0 -12mm; padding: 9mm 9mm 0 12mm; height: 40mm; }
.head-r { height: 40mm; padding-top: 11mm; }
h1 { font-weight: 300; font-size: 22pt; letter-spacing: 2.5px; line-height: 1.15; color: #444; }
.role { margin-top: 4mm; font-size: 8.8pt; letter-spacing: 1px; color: #555; line-height: 1.6; }
.contact div { margin-bottom: 2.4mm; font-size: 8.2pt; }
.contact a { color: #3a3a3a; text-decoration: none; }
h2 { font-weight: 700; font-size: 10.5pt; letter-spacing: 1px; color: #333; margin: 4.4mm 0 2.2mm; padding-bottom: 1.4mm; border-bottom: 1px solid #d5d5d5; }
.right h2 { font-size: 9.5pt; }
.profile { text-align: justify; }
.job { margin-bottom: 2.2mm; }
.date { font-weight: 700; font-size: 8.2pt; }
.co { color: #666; font-size: 8.2pt; }
.title { font-weight: 700; font-size: 8.9pt; margin: 0.4mm 0 0.7mm; color: #2b2b2b; }
.sub { font-size: 7.4pt; color: #666; margin-bottom: 0.7mm; }
ul { padding-left: 3.6mm; }
li { margin-bottom: 0.8mm; text-align: justify; }
li b { color: #2b2b2b; }
.right li { text-align: left; margin-bottom: 1.3mm; }
</style></head>
<body><div class="page">
<div class="left">
  <div class="head-l">
    <h1>${mayus(`${n1} ${n2}`)}<br>${mayus(apellidos.join(' '))}</h1>
    <div class="role">${cv.titular.map(mayus).join('<br>')}</div>
  </div>
  <h2>PERFIL</h2>
  <p class="profile">${e(cv.perfil)}</p>
  <h2>EXPERIENCIA LABORAL</h2>
  ${trabajos.map((t, i) => `<div class="job">
    <div class="date">${t.inicio} – ${t.fin ?? 'Actualidad'}</div>
    <div class="co">${e(t.empresa)} | ${e(t.lugar)}, Colombia</div>
    <div class="title">${e(t.cargo)}</div>
    ${i === 0 ? `<div class="sub">${e(t.resumen.split(/(?<=\.) /)[0])}</div>` : ''}
    ${lista(t.logros.map(vineta))}
  </div>`).join('\n  ')}
</div>
<div class="right">
  <div class="head-r contact">
    <div>${e(telefono)}</div>
    <div><a href="mailto:${e(correo)}">${e(correo)}</a></div>
    <div>${e(ciudad)}</div>
    <div><a href="${e(enlaces.linkedin)}">${e(enlaces.linkedin.replace(/^https:\/\/(www\.)?/, ''))}</a></div>
  </div>
  <h2>EDUCACIÓN</h2>${lista(f.educacion.map(hito))}
  <h2>${mayus(f.certificacionesTitulo)}</h2>${lista(f.certificaciones.map(hito))}
  <h2>HABILIDADES TÉCNICAS</h2>${lista(cv.habilidades.map(vineta))}
  <h2>IDIOMAS</h2>${lista(f.idiomas.split(' · ').map((x) => `<li>${e(x)}</li>`))}
</div>
</div></body></html>`

const version = process.env.CV_VERSION ? `v${process.env.CV_VERSION}` : 'borrador'
const destino = join(raiz, 'cv', `CV_EdgarAdrianGuzmanVargas_BackendNET_${version}.pdf`)
const temporal = await mkdtemp(join(tmpdir(), 'cv-'))
await mkdir(dirname(destino), { recursive: true })
let paginas
try {
  const pagina = join(temporal, 'cv.html')
  await writeFile(pagina, html)
  execFileSync(chrome, [
    '--headless=new', '--no-sandbox', '--disable-gpu', `--user-data-dir=${join(temporal, 'perfil')}`,
    '--no-pdf-header-footer', `--print-to-pdf=${destino}`, pathToFileURL(pagina).href,
  ], { stdio: 'pipe', timeout: 60000 })
  paginas = (await readFile(destino, 'latin1')).match(/\/Type\s*\/Page\b/g)?.length
} finally {
  await rm(temporal, { recursive: true, force: true })
  await rm(join(raiz, 'build-ssr'), { recursive: true, force: true })
}
if (paginas !== 1) {
  await rm(destino, { force: true })
  fallar(`el texto ocupa ${paginas ?? '?'} páginas y debe caber en 1. Acorta algún logro.`)
}
console.log(`generar-cv: ${destino}`)
