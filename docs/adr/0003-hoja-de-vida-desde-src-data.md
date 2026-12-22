# ADR 0003: La hoja de vida en PDF se genera desde src/data

- Estado: propuesta
- Fecha: 2026-12-22

## Contexto

La hoja de vida se editaba en un HTML aparte (v3, en Drive). Cada cambio de perfil había que repetirlo ahí. El PDF lleva teléfono y correo, y este repositorio es público: cualquiera con cuenta de GitHub puede descargar lo que un workflow deje en *Actions*.

## Decisión

- `scripts/generar-cv.mjs` arma el PDF con el diseño de la v3. La experiencia, la educación, los cursos y los idiomas salen de `src/data`; el titular, el perfil y las habilidades, de `src/data/secciones/cv.ts`.
- El contacto llega por el secreto `CV_CONTACTO`. En el repositorio no hay datos personales.
- El PDF sale sin clave, para enviarlo a reclutadores y sistemas ATS. Por eso el workflow no lo sube a *Actions*, donde sería público.
- El sitio no enlaza ni publica el PDF.

## Consecuencias

- Falta definir el destino privado al que el workflow entrega el PDF. Mientras tanto, el archivo se obtiene con `npm run cv`.
- El número de versión es el número de ejecución del workflow más 3, porque la v3 fue la última hecha a mano.
- Archivar cada versión en Drive sigue siendo manual.
