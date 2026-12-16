# ADR 0001: El texto de LinkedIn vive en un perfil.md editado a mano

- Estado: aceptada
- Fecha: 2026-12-15

## Contexto

Los datos del portafolio están en `src/data`, divididos por secciones (PR #5). El texto para LinkedIn también tiene que salir de esa información, sin agregar nada que no esté en la data.

## Opciones

1. **Script generador (PR #6):** `npm run linkedin` leía `src/data` con Vite y escribía el markdown. Una sola fuente, pero con un script que mantener para algo que cambia pocas veces al año.
2. **Markdown como única fuente:** el portafolio leería `perfil.md` y se borraría `src/data`. Una sola fuente, pero con un parser y un formato rígido que rompe el build si un título queda mal escrito.
3. **Markdown suelto:** un `perfil.md` editado a mano, y el portafolio sigue con `src/data`.

## Decisión

Opción 3. El PR #6 se cerró sin unir.

## Consecuencias

- Hay dos sitios con la misma información: `perfil.md` y `src/data`. Un cambio en uno se copia a mano en el otro.
- No hay scripts ni parsers que mantener.

## Cuándo revisarla

Si los dos sitios empiezan a no coincidir, o el perfil cambia seguido, vale la pena volver a la opción 1 o 2.
