# A ojo — juego diario de estimación

Tres preguntas imposibles al día, un intento, sin Google. Puntuación = cuántas veces te alejas de la cifra real (×1 = clavado). La nota del día es la media geométrica de las tres (la natural para errores de "veces": un fallo gigante no hunde todo).

En producción: **https://aojo.com.es** (GitHub Pages + dominio de OVH). Supabase guarda de forma anónima la nota de cada partida (sin mostrar nada al jugador), solo para saber cuánta gente juega.

## Archivos

- `index.html` — la página (diseño y estructura).
- `app.js` — la lógica del juego. Arriba del todo está la **configuración**.
- `preguntas.js` — el banco de preguntas: 182 días = 546 preguntas (del 20-dic-2026 al 19-jun-2027), con respuesta, explicación y fuente.
- `supabase.sql` — tabla para comparar resultados entre jugadores.
- `og.png` / `icon.png` — vista previa al compartir el enlace e icono de la pantalla de inicio.
- `CNAME` — el dominio propio (no tocar).

Es una web 100 % estática: no necesita servidor ni compilación.

## Lanzarla (5 minutos, gratis)

**Opción rápida — Netlify Drop**
1. Entra en https://app.netlify.com/drop
2. Arrastra la carpeta `aojo` entera.
3. Ya tienes una URL pública. Desde el panel puedes ponerle un dominio propio (p. ej. `aojo.es`).

**Alternativas:** GitHub Pages (sube los archivos a un repo → Settings → Pages) o Vercel (importa el repo, sin configuración).

## Antes de lanzar

1. **Fecha de inicio** — en `app.js`, cambia `FECHA_INICIO` al día del puzzle #1 (formato `AAAA-MM-DD`, hora de Madrid). Ahora mismo es `2026-12-20`.
2. **Más preguntas** — hay contenido hasta el 19 de junio de 2027 (día 182). Si no se añaden más, el día 183 vuelve a empezar por el día 1. Para añadir, pon bloques de 3 preguntas al final de `preguntas.js`:

```js
[
  { q: "¿Pregunta?", u: "unidad", a: 12345,
    x: "Cómo se podía estimar.", f: "Fuente", l: "https://enlace-a-la-fuente" },
  { ... }, { ... }
],
```

Las preguntas de «¿hace cuántos años…?» de los días 31-182 están calculadas para 2027.

## Registro anónimo en Supabase

Cada partida del día guarda en la tabla `resultados` (ver `supabase.sql`) el número de día y la nota, sin ningún dato personal. No se muestra nada a los jugadores; sirve para ver cuánta gente juega (Supabase → Table Editor → `resultados`). Para desactivarlo, deja vacíos `SUPABASE_URL` y `SUPABASE_KEY` en `app.js`.

## Cómo escribir buenas preguntas

- La respuesta es **un número** con fuente fiable y fecha clara ("en 2025", "a finales de 2025").
- Se puede **estimar razonando** con cosas que la gente sabe (población, distancias, horas…).
- Mezcla cada día: una de España, una del mundo/actualidad y una de ciencia o cálculo.
- La explicación (`x`) es la parte que engancha: enseña el truco para estimarla.
