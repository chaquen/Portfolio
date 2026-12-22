# Datos del sitio

Todo lo que dice el portafolio sale de esta carpeta. Cada archivo guarda una sección con sus dos idiomas (`es` y `en`) juntos, para revisarlos lado a lado.

| Archivo | Qué tiene |
| --- | --- |
| `sitio.ts` | Nombre, año de inicio, URL del sitio, enlaces y usuario de GitHub |
| `tipos.ts` | La forma de cada sección (si falta un campo, TypeScript avisa) |
| `secciones/presentacion.ts` | Título, rol, lema, "sobre mí" y datos destacados |
| `secciones/enfoque.ts` | Las cuatro tarjetas de enfoque |
| `secciones/experiencia/` | Un archivo por empleo; `index.ts` define el orden |
| `secciones/habilidades.ts` | Capas de habilidades y "también" |
| `secciones/formacion.ts` | Educación, cursos, certificaciones e idiomas |
| `secciones/cv.ts` | Titular, perfil y habilidades de la hoja de vida en PDF |
| `secciones/proyectos.ts` | Textos de la sección de proyectos (los repos vienen de GitHub) |
| `secciones/contacto.ts` | Llamado a contacto |
| `secciones/interfaz.ts` | Menú, accesibilidad, cajetín y pie de página |
| `index.ts` | Junta todo y es el único punto de consulta |

## Cómo consultarlo

```ts
import { contenido, presentacion, empleos, formacion } from './data'

contenido.es.rol            // el contenido completo de una página, como lo usa el sitio
presentacion.en.sobreMi     // una sección suelta
empleos.map((e) => e.es.cargo)
```

## Cambios comunes

- **Nuevo empleo:** crea `secciones/experiencia/<empresa>.ts` copiando uno existente y agrégalo a `empleos` en `secciones/experiencia/index.ts`.
- **Nueva certificación:** agrégala arriba de la lista en `secciones/formacion.ts`, en los dos idiomas.
