-- Tabla para comparar resultados entre jugadores (opcional).
-- Pégalo en Supabase → SQL Editor → Run.

create table if not exists public.resultados (
  id bigint generated always as identity primary key,
  dia int not null check (dia > 0),
  f1 double precision not null check (f1 >= 1),
  f2 double precision not null check (f2 >= 1),
  f3 double precision not null check (f3 >= 1),
  media double precision not null check (media >= 1),
  creado timestamptz not null default now()
);

create index if not exists resultados_dia_idx on public.resultados (dia);

alter table public.resultados enable row level security;

-- Cualquiera puede leer y añadir resultados (anónimos), nadie puede editarlos ni borrarlos.
create policy "leer resultados" on public.resultados for select to anon using (true);
create policy "añadir resultados" on public.resultados for insert to anon with check (true);
