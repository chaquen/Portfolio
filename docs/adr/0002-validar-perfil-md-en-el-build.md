# ADR 0002: El build valida que perfil.md coincida con src/data

- Estado: aceptada
- Fecha: 2026-12-16
- Cambia: la consecuencia de la ADR 0001 de que los dos sitios se sincronizan solo a mano.

## Contexto

La ADR 0001 dejó `perfil.md` editado a mano y aceptó el riesgo de que `perfil.md` y `src/data` dejen de coincidir. Adrián prefiere que el pipeline lo detecte: `src/data` es la fuente y `perfil.md` es un producto derivado, más corto.

## Decisión

`perfil.md` se sigue editando a mano (no hay generador). `scripts/validar-perfil.mjs` lo compara con `src/data` y el build falla si no coinciden. Revisa:

- Titular, Acerca de, habilidades, educación, certificaciones e idiomas: iguales al texto en español de `src/data`.
- Experiencia: mismos empleos, cargos, fechas y lugares, en orden; los mismos logros, reconocidos por su etiqueta; el resumen sale del resumen de `src/data`.
- Límites de LinkedIn: titular 220, Acerca de 2600 y cada experiencia 2000 caracteres.

El texto de cada logro no se compara palabra por palabra, para poder acortarlo.

## Consecuencias

- Un cambio en `src/data` sin llevarlo a `perfil.md` rompe el build en Vercel: el sitio sigue con la versión anterior hasta corregirlo.
- Si cambia el formato de `perfil.md` (títulos, viñetas), hay que ajustar el script. Es el costo que la ADR 0001 quería evitar.
