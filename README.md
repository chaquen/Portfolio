# Portafolio · Edgar Adrián Guzmán Vargas

Sitio personal en español e inglés. Muestra mi perfil, experiencia, proyectos, habilidades y formación.

Personal site in Spanish and English: profile, experience, projects, skills and education.

## Tecnologías

React · TypeScript · Vite. Sin dependencias de interfaz extra: los estilos son CSS propio con tema claro y oscuro según el sistema.

## Desarrollo

```bash
npm install
npm run dev
```

## Compilar

```bash
npm run build
npm run preview
```

## Contenido

Todo el texto está en la carpeta `src/data/`, un archivo por sección con sus dos idiomas (`es` y `en`). El mapa de archivos está en `src/data/README.md`.

## Dónde vive cada cosa

Guía para mí o para cualquier IA que retome este perfil.

- **Este repositorio es la base.** El texto del sitio está en `src/data/` (es y en). El texto para LinkedIn está en `perfil.md`.
- **LinkedIn se copia desde `perfil.md`, nunca al revés.** Un cambio empieza en `src/data`, pasa a `perfil.md` y de ahí se pega en LinkedIn.
- **La hoja de vida en PDF se genera desde `src/data`** (ver "Hoja de vida en PDF"). Las versiones se archivan en Google Drive, Mi unidad. Cada versión se guarda numerada, sin sobrescribir la anterior: `CV_EdgarAdrianGuzmanVargas_BackendNET_v1.pdf`, `_v2.pdf`, `_v3.pdf`. La v3 tiene además su fuente HTML (`cv_backend_net_v3.html`); desde la v4 la fuente es este repositorio.

## Hoja de vida en PDF

`npm run cv` crea el PDF en la carpeta `cv/`. Necesita Google Chrome. Falla si el texto no cabe en una página.

El teléfono, el correo y la ciudad no están en el repositorio. En tu computador van en un archivo `cv.local` (git lo ignora), en una línea:

```
teléfono|correo|ciudad
```

Al unir a `master` un cambio que toque la hoja de vida, `.github/workflows/cv.yml` genera la versión siguiente, comprueba que quepa en una página y la envía como adjunto al correo del contacto. El sitio no la publica. Usa dos secretos (*Settings → Secrets and variables → Actions*):

- `CV_CONTACTO`: esa misma línea.
- `GMAIL_CLAVE_APP`: una contraseña de aplicación de Gmail (<https://myaccount.google.com/apppasswords>; pide tener la verificación en dos pasos).

## Despliegue

Vercel usa `vercel.json`: comando `npm run build`, carpeta de salida `build`. El build falla si `perfil.md` no coincide con `src/data` (`npm run validar`).

Instrucciones para agentes de IA: `AGENTS.md`.
