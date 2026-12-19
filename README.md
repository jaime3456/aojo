# A ojo — juego diario de estimación

Tres preguntas imposibles al día, un intento, sin Google. Puntuación = cuántas veces te alejas de la cifra real (×1 = clavado). La nota del día es la media geométrica de las tres (la natural para errores de "veces": un fallo gigante no hunde todo).

En producción: **https://aojo.com.es** (GitHub Pages + dominio de OVH + ranking en Supabase).

## Archivos

- `index.html` — la página (diseño y estructura).
- `app.js` — la lógica del juego. Arriba del todo está la **configuración**.
- `preguntas.js` — el banco de preguntas (30 días = 90 preguntas, con respuesta, explicación y fuente).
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
2. **Más preguntas** — hay contenido para 30 días. Al llegar al día 31 el juego vuelve a empezar por el día 1, así que conviene ir añadiendo bloques de 3 preguntas al final de `preguntas.js`:

```js
[
  { q: "¿Pregunta?", u: "unidad", a: 12345,
    x: "Cómo se podía estimar.", f: "Fuente", l: "https://enlace-a-la-fuente" },
  { ... }, { ... }
],
```

Las preguntas fechadas (lotería 2026, Oktoberfest 2026…) están pensadas para estas semanas; si lanzas más tarde, revísalas.

## Comparar con otros jugadores (opcional)

Sin esto el juego funciona igual (estadísticas, rachas y archivo se guardan en el navegador de cada jugador). Para mostrar "Mejor que el 72 % de los jugadores":

1. Crea un proyecto gratis en https://supabase.com
2. SQL Editor → pega `supabase.sql` → Run.
3. Project Settings → API → copia la **Project URL** y la **anon public key**.
4. Pégalas en `app.js` en `SUPABASE_URL` y `SUPABASE_KEY`.

Solo se envían los resultados de quien juega el puzzle el mismo día (no los del archivo). La clave *anon* es pública por diseño; la tabla solo permite leer y añadir.

## Cómo escribir buenas preguntas

- La respuesta es **un número** con fuente fiable y fecha clara ("en 2025", "a finales de 2025").
- Se puede **estimar razonando** con cosas que la gente sabe (población, distancias, horas…).
- Mezcla cada día: una de España, una del mundo/actualidad y una de ciencia o cálculo.
- La explicación (`x`) es la parte que engancha: enseña el truco para estimarla.
