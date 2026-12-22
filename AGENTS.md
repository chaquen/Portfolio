# Instrucciones para agentes

Portafolio personal de Edgar Adrián Guzmán Vargas, en español e inglés. React, TypeScript y Vite, publicado en Vercel.

## Dónde vive cada cosa

- `src/data/` es la fuente de todo el perfil. Cada archivo es una sección con sus dos idiomas (`es` y `en`). El mapa está en `src/data/README.md`.
- `perfil.md` es el texto para LinkedIn: un producto derivado de `src/data`, más corto. LinkedIn se copia desde `perfil.md`, nunca al revés.
- La hoja de vida en PDF se genera desde `src/data` (`npm run cv` y `.github/workflows/cv.yml`). Las versiones se archivan en Google Drive, Mi unidad, numeradas (`_v1`, `_v2`, `_v3`…). Una versión nueva lleva el siguiente número y no sobrescribe la anterior.
- Las decisiones están en `docs/adr/`.

## Reglas

1. **No agregues información que no esté en `src/data`** sin la autorización de Adrián. Esto vale para el sitio, `perfil.md`, LinkedIn y la hoja de vida.
2. **Un cambio de perfil empieza en `src/data`** y luego se lleva a `perfil.md`. Cambia los dos idiomas.
3. **`perfil.md` debe decir lo mismo que `src/data`.** Puede acortar los logros para caber en los límites de LinkedIn, pero no cambiar datos, quitar ni agregar. `npm run validar` lo revisa, y el build falla si no coinciden.
4. **Nunca escribas el teléfono, el correo ni la ciudad de la hoja de vida en el repositorio**, ni subas el PDF a él o a *Actions*: es público.
5. **Todo cambio va por pull request.** Vercel publica una vista previa por PR; unir a `master` publica el sitio.

## Comandos

```bash
npm install
npm run dev       # sitio local
npm run validar   # perfil.md contra src/data
npm run cv        # hoja de vida en PDF, en cv/
npm run lint
npm run build     # incluye la validación
```
