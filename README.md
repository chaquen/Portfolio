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
- **Hoja de vida en PDF: Google Drive, Mi unidad.** Cada versión se guarda numerada, sin sobrescribir la anterior: `CV_EdgarAdrianGuzmanVargas_BackendNET_v1.pdf`, `_v2.pdf`, `_v3.pdf`. A partir de la v3, junto al PDF está su fuente HTML con el mismo número (`cv_backend_net_v3.html`), con la que se genera el PDF. Una versión nueva lleva el siguiente número en los dos archivos.

## Despliegue

Vercel usa `vercel.json`: comando `npm run build`, carpeta de salida `build`. El build falla si `perfil.md` no coincide con `src/data` (`npm run validar`).

Instrucciones para agentes de IA: `AGENTS.md`.
