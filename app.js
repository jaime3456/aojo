{
// ====== CONFIGURACIÓN ======
// Día 1 del juego (hora de Madrid). Cámbialo a la fecha de lanzamiento real.
const FECHA_INICIO = '2026-12-20';
// Comparación con otros jugadores (opcional). Rellena con tu proyecto de Supabase
// (ver README.md y supabase.sql). Si se dejan vacíos, esa parte simplemente no aparece.
const SUPABASE_URL = 'https://zrbcjhikejkotmomycea.supabase.co';
const SUPABASE_KEY = 'sb_publishable_crYIULHu7NWV37QCtjeFRg_nKG9HdbQ';
// ===========================

const P = window.PREGUNTAS || [];
const $ = id => document.getElementById(id);
const CLAVE = 'aojo:v1';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- almacenamiento ----------
let mem = {plays:{}};
const cargar = () => { try { const r = localStorage.getItem(CLAVE); if (r) mem = JSON.parse(r); } catch (e) {} mem.plays ||= {}; };
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(mem)); } catch (e) {} };
cargar();

// ---------- fechas (Madrid) ----------
const partesMadrid = () => {
  const f = new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/Madrid', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
  const o = {}; for (const p of f.formatToParts(new Date())) o[p.type] = p.value; return o;
};
const utc = s => { const [y,m,d] = s.split('-').map(Number); return Date.UTC(y, m-1, d); };
const numHoy = () => { const p = partesMadrid(); return Math.max(1, Math.round((Date.UTC(+p.year, p.month-1, +p.day) - utc(FECHA_INICIO)) / 864e5) + 1); };
const fechaDe = n => new Date(utc(FECHA_INICIO) + (n-1)*864e5).toLocaleDateString('es-ES', {weekday:'long', day:'numeric', month:'long', timeZone:'UTC'});
const preguntasDe = n => P[(n-1) % P.length];

// ---------- números ----------
const ES = (n, o = {}) => n.toLocaleString('es-ES', {useGrouping:'always', ...o});
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const escalas = [[1e18,'trillón','trillones'],[1e15,'mil billones','mil billones'],[1e12,'billón','billones'],[1e9,'mil millones','mil millones'],[1e6,'millón','millones']];
function bonito(n) {
  if (!isFinite(n)) return '—';
  const a = Math.abs(n);
  if (a >= 1e21) {
    const e = Math.floor(Math.log10(a)), m = n / 10 ** e;
    return ES(+m.toPrecision(3)) + ' × 10' + String(e).split('').map(d => SUP[d] || '⁻').join('');
  }
  for (const [v, s, p] of escalas) if (a >= v) {
    const m = +(n / v).toPrecision(3);
    return ES(m) + ' ' + (m === 1 ? s : p);
  }
  if (a >= 1000) return ES(Math.round(n));
  return ES(+n.toPrecision(4), {maximumFractionDigits:3});
}
function exacto(n) {
  if (Number.isInteger(n) && Math.abs(n) < 1e10 && Math.abs(n) >= 1e6) return ES(n);
  return bonito(n);
}

const MULT = {k:1e3, mil:1e3, m:1e6, mill:1e6, millon:1e6, millones:1e6, millón:1e6, mm:1e6, millardo:1e9, millardos:1e9, billon:1e12, billón:1e12, billones:1e12, trillon:1e18, trillón:1e18, trillones:1e18, cuatrillon:1e24, cuatrillón:1e24, cuatrillones:1e24};
function numero(s) {
  s = s.replace(/\s/g, '');
  if (!s) return NaN;
  const pts = (s.match(/\./g) || []).length, cms = (s.match(/,/g) || []).length;
  if (pts && cms) s = s.replace(/\./g, '').replace(',', '.');
  else if (cms > 1) s = s.replace(/,/g, '');
  else if (cms === 1) s = s.replace(',', '.');
  else if (pts > 1 || /^\d{1,3}\.\d{3}$/.test(s)) s = s.replace(/\./g, '');
  return /^[\d.]+(e[+-]?\d+)?$/i.test(s) ? Number(s) : NaN;
}
function interpretar(txt) {
  let s = String(txt).toLowerCase().trim();
  if (!s) return NaN;
  s = s.replace(/[x×*·]\s*10\s*\^\s*(-?\d+)/g, 'e$1').replace(/^10\s*\^\s*(-?\d+)/, '1e$1').replace(/^10\s*e\s*/, '1e');
  const m = s.match(/^([\d.,\s]+(?:e[+-]?\d+)?)\s*(.*)$/i);
  if (!m) return NaN;
  let v = numero(m[1]);
  if (isNaN(v)) return NaN;
  for (const w of m[2].split(/[\s-]+/)) if (MULT[w]) v *= MULT[w];
  return v;
}

// calculadora: + - × ÷ ^ ( ) con decimales a la española
function calcular(expr) {
  const t = [], s = expr.toLowerCase().replace(/×|x/g, '*').replace(/÷|:/g, '/').replace(/([\d)])\s*(?=π|pi)/g, '$1*').replace(/π|pi/g, String(Math.PI));
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[\d.,]/.test(c)) { let j = i; while (j < s.length && /[\d.,e]/.test(s[j]) && !(s[j] === 'e' && !/\d/.test(s[j+1] || ''))) j++; const v = numero(s.slice(i, j)); if (isNaN(v)) return NaN; t.push(v); i = j; continue; }
    if ('+-*/^()'.includes(c)) { t.push(c); i++; continue; }
    if (/[a-zñóé]/.test(c)) { let j = i; while (j < s.length && /[a-zñóé]/.test(s[j])) j++; const w = s.slice(i, j); if (!MULT[w]) return NaN; t.push('*', MULT[w]); i = j; continue; }
    return NaN;
  }
  let k = 0;
  const ver = () => t[k];
  function prim() {
    const x = t[k++];
    if (x === '-') return -potencia();
    if (x === '+') return potencia();
    if (x === '(') { const v = suma(); if (t[k++] !== ')') throw 0; return v; }
    if (typeof x === 'number') return x;
    throw 0;
  }
  function potencia() { const b = prim(); if (ver() === '^') { k++; return b ** potencia(); } return b; }
  function prod() { let v = potencia(); while (ver() === '*' || ver() === '/') { const o = t[k++]; const r = potencia(); v = o === '*' ? v * r : v / r; } return v; }
  function suma() { let v = prod(); while (ver() === '+' || ver() === '-') { const o = t[k++]; const r = prod(); v = o === '+' ? v + r : v - r; } return v; }
  try { const v = suma(); return k === t.length ? v : NaN; } catch (e) { return NaN; }
}

// teclado de la calculadora: [tecla, clase, nombre accesible]
const TECLAS = [['C','fn','Borrar todo'],['⌫','fn','Borrar último'],['(','op'],[')','op'],
  ['7'],['8'],['9'],['÷','op','Dividir'],
  ['4'],['5'],['6'],['×','op','Multiplicar'],
  ['1'],['2'],['3'],['−','op','Restar'],
  ['0'],[',','','Coma decimal'],['^','op','Elevar a'],['+','op','Sumar'],
  ['mil','op pal','Mil'],['millones','op pal','Millones'],['=','igual','Calcular'],['π','op','Pi']].map(([k, c = '', l]) => [k, c, l]);

// ---------- puntuación ----------
const factor = (g, a) => (g > 0 && a > 0) ? Math.max(g / a, a / g) : Infinity;
const NIVELES = [[1.1,'🎯','Clavado','#1f9d55'],[1.5,'🟢','Muy cerca','#1f9d55'],[3,'🟡','Buen ojo','#c99400'],[10,'🟠','Lejos','#e5761f'],[Infinity,'🔴','Muy lejos','#e0322a']];
const nivel = f => NIVELES.find(n => f <= n[0]);
const cientifico = n => { const e = Math.floor(Math.log10(n)); return ES(+(n / 10 ** e).toPrecision(2)) + ' × 10' + String(e).split('').map(d => SUP[d] || '⁻').join(''); };
const txtF = f => !isFinite(f) ? '×∞' : '×' + (f < 10 ? ES(f, {minimumFractionDigits:1, maximumFractionDigits:1}) : f < 1e5 ? ES(Math.round(f)) : cientifico(f));
// Media geométrica: es la media natural para errores de "veces" (×2 y ×½ pesan lo mismo) y evita que un solo fallo gigante lo arruine todo.
const media = gs => Math.exp(gs.reduce((s, x) => s + Math.log(x), 0) / gs.length);

// ---------- estado de la partida ----------
let dia = numHoy(), hoy = numHoy(), paso = 'pregunta', borrador = '';
const jug = () => mem.plays[dia] ||= {g:[]};
const factoresDe = n => { const p = mem.plays[n], qs = preguntasDe(n); return p ? p.g.map((g, i) => factor(g, qs[i].a)) : []; };
const terminado = n => (mem.plays[n]?.g.length || 0) >= 3;

function leerHash() {
  const m = location.hash.match(/^#dia-(\d+)$/);
  const n = m ? +m[1] : hoy;
  dia = n >= 1 && n <= hoy ? n : hoy;
  paso = terminado(dia) ? 'fin' : 'pregunta';
}

// ---------- vistas ----------
const vista = $('vista');
function cabecera() {
  $('titDia').textContent = 'A ojo #' + dia;
  $('fecha').textContent = fechaDe(dia) + (dia < hoy ? ' · archivo' : '');
  const n = mem.plays[dia]?.g.length || 0;
  [...$('dots').children].forEach((d, i) => d.className = i < n ? 'ok' : i === n && paso !== 'fin' ? 'on' : '');
}

function pintar() {
  cabecera();
  const n = jug().g.length;
  if (paso === 'revelar' && n > 0) return pintarRevelar(n - 1);
  if (paso === 'fin' || n >= 3) return pintarFin();
  pintarPregunta(n);
}

function pintarPregunta(i) {
  const q = preguntasDe(dia)[i];
  vista.innerHTML = `
    <p class="q">${esc(q.q)}</p>
    <p class="unit">Responde en: <strong>${esc(q.u)}</strong></p>
    <form class="row" id="form" autocomplete="off">
      <label class="field"><span class="sr" style="position:absolute;left:-9999px">Tu estimación</span>
        <input id="resp" inputmode="decimal" placeholder="Tu estimación" aria-describedby="prev">
        <span class="prev" id="prev">Ej.: 2,5 millones · 40.000 · 3e9</span></label>
      <button class="go" id="enviar" type="submit" disabled>Responder</button>
    </form>
    <button class="ghost" type="button" id="bCalc" aria-expanded="false" style="margin-top:12px">🧮 Calculadora</button>
    <div class="calc" id="calc" hidden>
      <div class="pant"><input id="expr" inputmode="none" autocomplete="off" placeholder="0" aria-label="Operación"><div class="res" id="cres" aria-live="polite"></div></div>
      <div class="teclas">${TECLAS.map(([k, c, l]) => `<button type="button" data-k="${k}" class="${c}" aria-label="${l || k}">${k}</button>`).join('')}</div>
      <button type="button" id="usar" class="usar" disabled>Usar como respuesta</button>
    </div>
    <p class="tip">Un solo intento. Piensa en piezas que sí conozcas y multiplica.</p>`;
  const inp = $('resp'), prev = $('prev'), btn = $('enviar');
  const upd = () => {
    borrador = inp.value;
    const v = interpretar(inp.value);
    if (!inp.value.trim()) { prev.className = 'prev'; prev.textContent = 'Ej.: 2,5 millones · 40.000 · 3e9'; btn.disabled = true; return; }
    if (!isFinite(v) || v <= 0) { prev.className = 'prev err'; prev.textContent = 'No entiendo ese número'; btn.disabled = true; return; }
    prev.className = 'prev'; prev.innerHTML = '≈ <b>' + esc(bonito(v)) + '</b> ' + esc(q.u); btn.disabled = false;
  };
  inp.value = borrador; upd();
  inp.addEventListener('input', upd);
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const v = interpretar(inp.value);
    if (!(v > 0) || !isFinite(v)) return;
    const p = jug();
    if (p.g.length !== i) return;
    p.g.push(v);
    if (!('hoy' in p)) p.hoy = dia === hoy;
    if (p.g.length === 3) p.t = Date.now();
    borrador = '';
    guardar();
    paso = 'revelar'; pintar();
    if (p.g.length === 3) enviarGlobal(dia);
  });
  const bc = $('bCalc'), calc = $('calc'), ex = $('expr'), cr = $('cres'), usar = $('usar');
  let ultimo = NaN;
  const cal = () => {
    ultimo = calcular(ex.value.replace(/−/g, '-'));
    const v = isFinite(ultimo) && ex.value.trim();
    cr.textContent = v ? '= ' + (Math.abs(ultimo) < 1e6 ? ES(+ultimo.toPrecision(10), {maximumFractionDigits:3}) : bonito(ultimo)) : ex.value.trim() ? '…' : '';
    usar.disabled = !(v && ultimo > 0);
  };
  const escribir = k => {
    const v = ex.value;
    if (k === 'C') ex.value = '';
    else if (k === '⌫') ex.value = v.replace(/\s*(mil|millones)\s*$|.$/, '');
    else if (k === '=') { if (isFinite(ultimo) && v.trim()) ex.value = (Math.abs(ultimo) >= 1e15 ? ultimo.toExponential() : String(+ultimo.toPrecision(10))).replace('e+', 'e').replace('.', ','); }
    else if (k === 'mil' || k === 'millones') ex.value = v.replace(/\s+$/, '') + ' ' + k + ' ';
    else ex.value = v + k;
    cal();
  };
  bc.addEventListener('click', () => { calc.hidden = !calc.hidden; bc.setAttribute('aria-expanded', !calc.hidden); bc.textContent = calc.hidden ? '🧮 Calculadora' : '🧮 Ocultar calculadora'; });
  ex.addEventListener('input', cal);
  ex.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); escribir('='); } });
  calc.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => escribir(b.dataset.k)));
  usar.addEventListener('click', () => { if (isFinite(ultimo) && ultimo > 0) { inp.value = String(+ultimo.toPrecision(6)).replace('.', ','); upd(); if (!matchMedia('(pointer:coarse)').matches) inp.focus(); inp.scrollIntoView({block:'center', behavior:'smooth'}); } });
  if (!matchMedia('(pointer:coarse)').matches) inp.focus();
}

function escala(g, a) {
  const lo = Math.log10(Math.min(g, a)) - 0.6, hi = Math.log10(Math.max(g, a)) + 0.6;
  const pos = v => ((Math.log10(v) - lo) / (hi - lo) * 100).toFixed(2) + '%';
  const b1 = Math.max(lo, Math.log10(a / 2)), b2 = Math.min(hi, Math.log10(a * 2));
  const bl = ((b1 - lo) / (hi - lo) * 100).toFixed(2), bw = ((b2 - b1) / (hi - lo) * 100).toFixed(2);
  return `<div class="scale" role="img" aria-label="Tu respuesta frente a la real en escala logarítmica">
    <div class="ax"></div><div class="band" style="left:${bl}%;width:${bw}%" title="Zona ×2"></div>
    <div class="mk" style="left:${pos(a)};color:var(--blue)">Real<i style="background:var(--blue)"></i></div>
    <div class="mk yo" style="left:${pos(g)};color:var(--coral)">Tú<i style="background:var(--coral)"></i></div></div>`;
}

function pintarRevelar(i) {
  const q = preguntasDe(dia)[i], g = jug().g[i], f = factor(g, q.a), [, emo, nom, col] = nivel(f);
  const ult = i === 2;
  vista.innerHTML = `<div class="rev">
    <p class="q" style="font-size:clamp(18px,3.6vw,22px);margin-top:14px">${esc(q.q)}</p>
    <div class="pair">
      <div><p class="lab">Respuesta real</p><p class="num" style="color:var(--blue)">${esc(exacto(q.a))}</p><p class="lab">${esc(q.u)}</p></div>
      <div><p class="lab">Tu estimación</p><p class="num" style="color:var(--coral)">${esc(bonito(g))}</p><p class="lab">${esc(q.u)}</p></div>
    </div>
    <span class="fac" style="background:${col}">${emo} ${txtF(f)} · ${nom}</span>
    ${escala(g, q.a)}
    <div class="how"><h3>Cómo se podía estimar</h3><p>${esc(q.x)}</p></div>
    <p class="src">Fuente: ${q.l && /^https:\/\//.test(q.l) ? `<a href="${esc(q.l)}" target="_blank" rel="noopener">${esc(q.f)}</a>` : esc(q.f)}</p>
    <button class="go" type="button" id="seguir" style="width:100%">${ult ? 'Ver mi resultado' : 'Siguiente pregunta →'}</button></div>`;
  $('seguir').addEventListener('click', () => { paso = ult ? 'fin' : 'pregunta'; pintar(); window.scrollTo({top:0, behavior:'smooth'}); });
  $('seguir').focus({preventScroll:true});
}

function textoCompartir(n) {
  const fs = factoresDe(n);
  return `A ojo #${n}\n${fs.map(f => nivel(f)[1]).join(' ')}  ${fs.map(txtF).join(' · ')}\nMedia: ${txtF(media(fs))}\n${location.href.split('#')[0]}`;
}

function pintarFin() {
  paso = 'fin'; cabecera();
  const qs = preguntasDe(dia), fs = factoresDe(dia), m = media(fs), [, emo, nom, col] = nivel(m);
  vista.innerHTML = `<div class="fin">
    <p class="lab" style="margin:18px 0 4px;color:var(--mute)">${dia === hoy ? 'Tu nota de hoy' : 'Tu nota del #' + dia}</p>
    <p class="big" style="color:${col}">${txtF(m)}</p>
    <p style="margin:6px 0 0;font-weight:600">${emo} ${nom}: de media te quedaste a ${txtF(m)} de las cifras reales.</p>
    <div class="res3">${qs.map((q, i) => `<div><em>${nivel(fs[i])[1]}</em><span title="${esc(q.q)}">${esc(q.q)}</span><b>${txtF(fs[i])}</b></div>`).join('')}</div>
    <div class="glob" id="glob" hidden></div>
    <div class="row"><button class="go" type="button" id="compartir" style="flex:1 1 200px">${puedeCompartir() ? 'Compartir resultado' : 'Copiar resultado'}</button><button class="ghost" type="button" id="verStats" style="flex:1 1 160px">📊 Estadísticas</button></div>
    <div class="row" style="margin-top:10px"><button class="ghost" type="button" id="repaso" style="flex:1 1 200px">Repasar respuestas</button>${dia < hoy ? `<button class="ghost" type="button" id="aHoy" style="flex:1 1 160px">Ir al puzzle de hoy</button>` : hoy > 1 ? `<button class="ghost" type="button" id="aArch" style="flex:1 1 160px">Jugar días anteriores</button>` : ''}</div>
    ${dia === hoy ? `<p class="next">Siguiente puzzle en <b id="cuenta">--:--:--</b></p>` : ''}</div>`;
  $('compartir').addEventListener('click', () => compartir(textoCompartir(dia)));
  $('verStats').addEventListener('click', abrirStats);
  $('repaso').addEventListener('click', () => { repasoIdx = 0; pintarRepaso(); });
  $('aHoy')?.addEventListener('click', () => { location.hash = ''; });
  $('aArch')?.addEventListener('click', abrirArchivo);
  tic();
  if (mem.plays[dia]?.hoy && !mem.plays[dia].enviado) enviarGlobal(dia); else pedirGlobal(dia);
}

let repasoIdx = 0;
function pintarRepaso() {
  pintarRevelar(repasoIdx);
  const b = $('seguir');
  b.textContent = repasoIdx < 2 ? 'Siguiente →' : 'Volver al resultado';
  b.replaceWith(b.cloneNode(true));
  $('seguir').addEventListener('click', () => { if (repasoIdx < 2) { repasoIdx++; pintarRepaso(); } else pintarFin(); window.scrollTo({top:0, behavior:'smooth'}); });
}

// ---------- compartir ----------
let tt;
function aviso(t) { const el = $('toast'); el.textContent = t; el.hidden = false; clearTimeout(tt); tt = setTimeout(() => el.hidden = true, 2600); }
const puedeCompartir = () => !!navigator.share && matchMedia('(pointer:coarse)').matches;
async function compartir(t) {
  if (puedeCompartir()) {
    try { await navigator.share({text: t}); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  copiar(t);
}
async function copiar(t) {
  try { await navigator.clipboard.writeText(t); aviso('Resultado copiado. ¡Pégalo donde quieras!'); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {}
    ta.remove(); aviso(ok ? 'Resultado copiado' : 'No se pudo copiar: ' + t.split('\n').slice(0, 3).join(' '));
  }
}

// ---------- cuenta atrás ----------
function tic() {
  const nuevo = numHoy();
  if (nuevo !== hoy) {
    const viejo = hoy; hoy = nuevo;
    // Si estaba viendo el resultado de ayer, pasa al puzzle nuevo; si está a mitad de una pregunta, no se le interrumpe.
    if (dia === viejo && paso === 'fin') { if (location.hash) location.hash = ''; else { leerHash(); pintar(); } }
    else cabecera();
  }
  const el = $('cuenta'); if (!el) return;
  const p = partesMadrid(), r = Math.max(0, 86400 - (p.hour * 3600 + p.minute * 60 + +p.second));
  const h = Math.floor(r / 3600), mi = Math.floor(r % 3600 / 60), s = r % 60;
  el.textContent = [h, mi, s].map(x => String(x).padStart(2, '0')).join(':');
}
setInterval(tic, 1000);

// ---------- estadísticas ----------
function stats() {
  const dias = Object.keys(mem.plays).map(Number).filter(terminado);
  const propios = dias.filter(n => mem.plays[n].hoy).sort((a, b) => a - b);
  let mejor = 0, run = 0, prev = null;
  for (const n of propios) { run = prev !== null && n === prev + 1 ? run + 1 : 1; mejor = Math.max(mejor, run); prev = n; }
  let actual = 0;
  for (let n = terminado(hoy) && mem.plays[hoy].hoy ? hoy : hoy - 1; n >= 1 && terminado(n) && mem.plays[n].hoy; n--) actual++;
  const medias = dias.map(n => media(factoresDe(n)));
  return {jugados:dias.length, actual, mejor, prom: medias.length ? media(medias) : NaN, medias};
}
function abrirStats() {
  const s = stats();
  const tramos = [[1.5,'≤ ×1,5'],[2,'≤ ×2'],[3,'≤ ×3'],[5,'≤ ×5'],[10,'≤ ×10'],[Infinity,'> ×10']];
  const cuenta = tramos.map(([t], i) => s.medias.filter(m => m <= t && (i === 0 || m > tramos[i-1][0])).length);
  const mx = Math.max(1, ...cuenta);
  $('cuerpoStats').innerHTML = `
    <div class="sg"><div><b>${s.jugados}</b><span>Jugados</span></div><div><b>${s.actual}</b><span>Racha</span></div><div><b>${s.mejor}</b><span>Mejor racha</span></div><div><b>${isNaN(s.prom) ? '–' : txtF(s.prom)}</b><span>Nota media</span></div></div>
    <h3 style="font-size:16px;margin:0 0 8px">Tus notas diarias</h3>
    <div class="dist">${tramos.map(([, l], i) => `<div><span>${l}</span><i style="width:${(cuenta[i] / mx * 100).toFixed(1)}%">${cuenta[i]}</i></div>`).join('')}</div>
    <p class="tip">Tus datos se guardan solo en este navegador.</p>`;
  $('dStats').showModal();
}

// ---------- archivo ----------
function abrirArchivo() {
  const l = $('listaArchivo'); l.innerHTML = '';
  for (let n = hoy; n >= 1; n--) {
    const b = document.createElement('button'); b.type = 'button';
    if (n === dia) b.setAttribute('aria-current', 'true');
    const fin = terminado(n), fs = fin ? factoresDe(n) : [];
    b.innerHTML = `<b class="num">#${n}</b><span>${esc(fechaDe(n))}${n === hoy ? ' · hoy' : ''}</span><span>${fin ? fs.map(f => nivel(f)[1]).join('') + ' ' + txtF(media(fs)) : (mem.plays[n]?.g.length ? 'A medias' : 'Sin jugar')}</span>`;
    b.addEventListener('click', () => { $('dArchivo').close(); location.hash = n === hoy ? '' : 'dia-' + n; });
    l.appendChild(b);
  }
  $('dArchivo').showModal();
}

// ---------- comparación global (Supabase, opcional) ----------
const globalOn = () => SUPABASE_URL && SUPABASE_KEY;
// Las claves nuevas (sb_publishable_…) van solo en 'apikey'; las antiguas (JWT) también en Authorization.
const H = () => ({apikey:SUPABASE_KEY, ...(SUPABASE_KEY.startsWith('eyJ') ? {Authorization:'Bearer ' + SUPABASE_KEY} : {}), 'Content-Type':'application/json'});
async function enviarGlobal(n) {
  const p = mem.plays[n];
  if (!globalOn() || !p?.hoy || p.enviado) return;
  const fs = factoresDe(n);
  try {
    const r = await fetch(SUPABASE_URL + '/rest/v1/resultados', {method:'POST', headers:{...H(), Prefer:'return=minimal'}, body:JSON.stringify({dia:n, f1:fs[0], f2:fs[1], f3:fs[2], media:media(fs)})});
    if (r.ok) { p.enviado = true; guardar(); pedirGlobal(n); }
  } catch (e) {}
}
async function pedirGlobal(n) {
  const box = $('glob'); if (!box || !globalOn() || !terminado(n)) return;
  const mio = media(factoresDe(n)), base = SUPABASE_URL + '/rest/v1/resultados?dia=eq.' + n;
  const contar = async filtro => {
    const r = await fetch(base + '&select=id' + filtro, {method:'HEAD', headers:{...H(), Prefer:'count=exact'}});
    if (!r.ok) throw new Error('ranking');
    return Number((r.headers.get('content-range') || '').split('/')[1]);
  };
  try {
    const [total, peores] = await Promise.all([contar(''), contar('&media=gt.' + mio)]);
    if (!(total >= 0) || n !== dia) return;
    const otros = total - (mem.plays[n]?.enviado ? 1 : 0);
    let html;
    if (otros <= 0) html = `<strong>¡Eres el primero en terminar el #${n}!</strong><br><span style="color:var(--mute);font-size:14px">Vuelve más tarde para ver cómo quedas frente al resto.</span>`;
    else {
      const r = await fetch(base + '&select=media&order=media.asc&offset=' + Math.floor(total / 2) + '&limit=1', {headers:H()});
      const med = r.ok ? (await r.json())[0]?.media : undefined;
      const pct = Math.round(peores / otros * 100);
      const tit = otros === 1 ? (peores ? 'Mejor que el otro jugador' : 'El otro jugador lo hizo mejor') : `Mejor que el ${pct} % de los ${ES(otros)} jugadores`;
      html = `<strong>${tit}</strong>` +
        (med ? `<br><span style="color:var(--mute);font-size:14px">Nota mediana del #${n}: ${txtF(med)}</span>` : '');
    }
    if (n !== dia || !$('glob')) return;
    box.innerHTML = html; box.hidden = false;
  } catch (e) {}
}

// ---------- diálogos ----------
$('tiers').innerHTML = NIVELES.map((n, i) => `<div><span>${n[1]}</span><b>${i === 0 ? '≤ ×1,1' : n[0] === Infinity ? '> ×10' : '≤ ×' + ES(n[0])}</b><span>${n[2]}</span></div>`).join('');
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-cerrar]')) d.close(); });
});
$('bAyuda').addEventListener('click', () => $('dAyuda').showModal());
$('bArchivo').addEventListener('click', abrirArchivo);
$('bStats').addEventListener('click', abrirStats);
$('dAyuda').addEventListener('close', () => { mem.visto = true; guardar(); $('resp')?.focus(); });
addEventListener('hashchange', () => { borrador = ''; leerHash(); pintar(); window.scrollTo({top:0}); });

// ---------- arranque ----------
function arrancar(d) {
  leerHash();
  if (d && typeof d.b === 'string' && d.dia === dia) borrador = d.b;
  pintar();
  if (!mem.visto && !Object.values(mem.plays).some(p => p.g?.length)) $('dAyuda').showModal();
  if (!P.length) vista.innerHTML = '<p>No hay preguntas cargadas.</p>';
}
window.claude?.hot?.snapshot?.(() => ({b:borrador, dia}));
window.claude?.hot?.ready ? window.claude.hot.ready(arrancar) : arrancar(window.claude?.hot?.data ?? {});
}
