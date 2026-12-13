// ============================================
// KITTY FLOWERS - MENU + TEMA + EVENTO + AVISOS + ADMIN + RULETA
// ============================================

// ╔══════════════════════════════════════════╗
// ║   CONFIGURACIÓN: ACÁ PONÉS TUS COSAS     ║
// ╚══════════════════════════════════════════╝

// 1) BACKEND (opcional pero necesario para que sea "1 persona por casilla" de verdad y para que
//    los avisos los vean TODAS). Pegá acá la URL de tu Apps Script (te dejé backend-apps-script.gs).
//    Si lo dejás vacío, todo funciona en "modo local de prueba" (solo en tu dispositivo).
const API_URL = 'https://script.google.com/macros/s/AKfycbxrOXbIPoGuPjtNI0sFd-tWKhT5v1HN2BIrQRs5WFnbJKQNcTd_DDwesGQbKM0CpDnG/exec';

// 2) WEBHOOK donde llega el número de quien reclama. Solo se usa si API_URL está vacío
//    (si usás el backend, el webhook se pone en el backend). Puede ser un webhook de Discord u otro.
const WEBHOOK_RECLAMO_URL = '';

// 3) Días que ya pasaron: del 1 al N quedan en gris y no se pueden abrir.
const ADV_PASADOS = 8;

// 4) HORA EXACTA en que se abre cada casilla. HORA DE PARAGUAY (termina en -03:00).
//    Formato: 'AAAA-MM-DDTHH:MM:SS-03:00'   Ejemplo: '2026-12-10T16:57:00-03:00' = 10 de diciembre, 4:57 pm.
//    (Esta hora NO se muestra en la página. Con el backend, ni siquiera viaja en el código.)
const ADV_APERTURA = {
   9: '2026-12-10T12:00:00-03:00',
  10: '2026-12-11T12:00:00-03:00',
  11: '2026-12-12T12:00:00-03:00',
  12: '2026-12-13T12:00:00-03:00',
  13: '2026-12-14T12:00:00-03:00',
  14: '2026-12-15T12:00:00-03:00',
  15: '2026-12-16T12:00:00-03:00',
  16: '2026-12-17T12:00:00-03:00',
  17: '2026-12-18T12:00:00-03:00',
  18: '2026-12-19T12:00:00-03:00',
  19: '2026-12-20T12:00:00-03:00',
  20: '2026-12-21T12:00:00-03:00',
  21: '2026-12-22T12:00:00-03:00',
  22: '2026-12-23T12:00:00-03:00',
  23: '2026-12-24T12:00:00-03:00',
  24: '2026-12-25T12:00:00-03:00'
};

// 5) IMAGEN QUE APARECE AL ABRIR cada casilla (la del premio). Pegá el link entre las comillas.
//    Si queda vacía, se muestra un mensaje de "es tuya".
const ADV_PREMIOS = {
   1: '',  2: '',  3: '',  4: '',  5: '',  6: '',  7: '',  8: '',
   9: '', 10: '', 11: '', 12: '', 13: '', 14: '', 15: '', 16: '',
  17: '', 18: '', 19: '', 20: '', 21: '', 22: '', 23: '', 24: ''
};

// 6) La imagen de cada puerta (la que se ve cerrada).
const ADV_IMGS = [
  'https://i.postimg.cc/CM6235VX/IMG-20261208-WA3414.jpg',
  'https://i.postimg.cc/sf0LkxR8/IMG-20261208-WA6039.jpg',
  'https://i.postimg.cc/T2Hsz1XC/IMG-20261208-WA8281.jpg',
  'https://i.postimg.cc/RCbYkhzR/IMG-20261208-WA0397.jpg',
  'https://i.postimg.cc/rsbYxnJr/IMG-20261208-WA0149.jpg',
  'https://i.postimg.cc/d3XSrHB1/IMG-20261208-WA1750.jpg',
  'https://i.postimg.cc/vTjSfqzG/IMG-20261208-WA7001.jpg',
  'https://i.postimg.cc/8c3nMKHG/IMG-20261208-WA8698.jpg',
  'https://i.postimg.cc/3NWcy5g5/IMG-20261208-WA6080.jpg',
  'https://i.postimg.cc/0jrB6Rpg/IMG-20261208-WA8628.jpg',
  'https://i.postimg.cc/mDLqsFkt/7-sin-titulo-20261208180553.png',
  'https://i.postimg.cc/brdBGc1F/IMG-20261208-WA9532.jpg',
  'https://i.postimg.cc/wvqPpsM6/IMG-20261208-WA5712.jpg',
  'https://i.postimg.cc/kGDpV3Wf/IMG-20261208-WA5729.jpg',
  'https://i.postimg.cc/brdBGc1x/IMG-20261208-WA9666.jpg',
  'https://i.postimg.cc/90zn45yG/IMG-20261208-WA2926.jpg',
  'https://i.postimg.cc/5yjRHd88/IMG-20261208-WA5490.jpg',
  'https://i.postimg.cc/TwtsYY5Q/IMG-20261208-WA7585.jpg',
  'https://i.postimg.cc/85p3SrcC/IMG-20261208-WA3990.jpg',
  'https://i.postimg.cc/V6KhLL0v/IMG-20261208-WA3676.jpg',
  'https://i.postimg.cc/rmfHFFRw/IMG-20261208-WA8342.jpg',
  'https://i.postimg.cc/hj2YPPQD/IMG-20261208-WA0795.jpg',
  'https://i.postimg.cc/PxXcj8JJ/IMG-20261208-WA3125.jpg',
  'https://i.postimg.cc/TwdS6W1h/IMG-20261208-WA6283.jpg'
];

// Claves guardadas como "huella" (hash), así no quedan escritas a la vista en el código.
const ADMIN_HASH  = '18de8b5135f55eb0b4530db42979b95c7e35471c476565bd23a6c02928649c4a';
const AVISOS_HASH = '937298e8e2d7b8092664624930490b04193066c2c41ea572395718fef9968953';

// ============================================
// Utilidades
// ============================================
const root = document.documentElement;
const viewEls = document.querySelectorAll('.view');

function cargarJSON(k, def) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
function guardarJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

async function sha256(t) {
  if (!window.crypto || !crypto.subtle) throw new Error('sin crypto');
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

let toastTimer;
function toast(t) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = t;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function hace(ts) {
  const s = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (s < 5) return 'justo ahora';
  if (s < 60) return 'hace ' + s + ' segundos';
  const m = Math.floor(s / 60);
  if (m < 60) return 'hace ' + m + (m === 1 ? ' minuto' : ' minutos');
  const h = Math.floor(m / 60);
  if (h < 24) return 'hace ' + h + (h === 1 ? ' hora' : ' horas');
  const d = Math.floor(h / 24);
  if (d < 30) return 'hace ' + d + (d === 1 ? ' día' : ' días');
  const mo = Math.floor(d / 30);
  if (mo < 12) return 'hace ' + mo + (mo === 1 ? ' mes' : ' meses');
  const a = Math.floor(mo / 12);
  return 'hace ' + a + (a === 1 ? ' año' : ' años');
}

// ============================================
// Navegación
// ============================================
function go(v) {
  document.querySelectorAll('.nav-btn').forEach(b => {
    const on = b.dataset.view === v;
    b.classList.toggle('active', on);
    if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    if (on) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  });
  viewEls.forEach(s => s.classList.toggle('show', s.id === 'view-' + v));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (v === 'evento' || v === 'actualizaciones') refrescarEstado();
  if (v === 'actualizaciones') cerrarBanner();
}
document.querySelectorAll('.nav-btn').forEach(b => b.onclick = () => go(b.dataset.view));

// ============================================
// Modo claro / oscuro
// ============================================
function setTheme(t, save) {
  root.setAttribute('data-theme', t);
  const btn = document.getElementById('themeBtn');
  if (btn) btn.setAttribute('aria-pressed', t === 'dark');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#231520' : '#FFC9DA');
  if (save) { try { localStorage.setItem('kitty_theme', t); } catch (e) {} }
  drawWheel();
}
function toggleTheme() {
  root.classList.add('theme-anim');
  setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  clearTimeout(window._themeTimer);
  window._themeTimer = setTimeout(() => root.classList.remove('theme-anim'), 500);
}

// ============================================
// Nieve ❄
// ============================================
(function nieve() {
  const cont = document.getElementById('snow');
  if (!cont || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const n = window.innerWidth < 600 ? 22 : 38;
  const formas = ['❄', '❅', '❆', '•'];
  for (let i = 0; i < n; i++) {
    const f = document.createElement('span');
    f.className = 'flake';
    f.textContent = formas[i % formas.length];
    f.style.left = (Math.random() * 100) + '%';
    f.style.fontSize = (9 + Math.random() * 14) + 'px';
    f.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
    f.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
    f.style.animationDuration = (9 + Math.random() * 12) + 's';
    f.style.animationDelay = (-Math.random() * 20) + 's';
    cont.appendChild(f);
  }
})();

// ============================================
// Sonidos (se generan solos, no hace falta ningún archivo)
// ============================================
let audioCtx = null;
function getAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function clicMetal(ctx, t, fuerza) {
  // ruido filtrado = "clic" metálico del picaporte
  const len = Math.floor(ctx.sampleRate * 0.06);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 5;
  const g = ctx.createGain(); g.gain.setValueAtTime(0.9 * fuerza, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
  src.connect(bp); bp.connect(g); g.connect(ctx.destination);
  src.start(t);
}
function sonidoCerrado() {
  // llave trancada: 3 sacudidas del picaporte + "clonc" de la cerradura
  try {
    const ctx = getAudio(); if (!ctx) return;
    const t = ctx.currentTime + 0.02;
    [0, 0.13, 0.27].forEach((dt, i) => clicMetal(ctx, t + dt, i === 2 ? 0.8 : 1));
    const o = ctx.createOscillator(); o.type = 'triangle';
    o.frequency.setValueAtTime(150, t + 0.36); o.frequency.exponentialRampToValueAtTime(55, t + 0.5);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t + 0.36); g.gain.exponentialRampToValueAtTime(0.7, t + 0.375); g.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
    o.connect(g); g.connect(ctx.destination); o.start(t + 0.36); o.stop(t + 0.55);
    if (navigator.vibrate) navigator.vibrate([40, 40, 40, 40, 70]);
  } catch (e) {}
}
function sonidoExito() {
  try {
    const ctx = getAudio(); if (!ctx) return;
    const t = ctx.currentTime;
    [659, 784, 1047].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t + i * 0.1); g.gain.exponentialRampToValueAtTime(0.35, t + i * 0.1 + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.1 + 0.35);
      o.connect(g); g.connect(ctx.destination); o.start(t + i * 0.1); o.stop(t + i * 0.1 + 0.4);
    });
  } catch (e) {}
}

// ============================================
// Comunicación con el backend (si hay API_URL)
// ============================================
async function postAPI(obj) {
  try {
    const r = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(obj) });
    return await r.json();
  } catch (e) { return { ok: false, error: 'red' }; }
}

// ============================================
// EVENTO: calendario de adviento
// ============================================
const puertas = {};                                   // día -> botón
let misReclamos = cargarJSON('kitty_mis_reclamos', {}); // día -> imagen del premio (lo que YO reclamé en este dispositivo)
let srv = { abiertos: null, reclamados: {} };         // lo que dice el backend

function estaAbierta(d) {
  if (srv.abiertos) return srv.abiertos.includes(d);
  const t = ADV_APERTURA[d];
  return !!t && Date.now() >= Date.parse(t);
}
function estadoPuerta(d) {
  if (d <= ADV_PASADOS) return 'pasado';
  if (misReclamos[d] !== undefined) return 'mia';
  if (srv.reclamados[d]) return 'reclamada';
  return estaAbierta(d) ? 'listo' : 'cerrada';
}
const ESTADOS = ['pasado', 'reclamada', 'mia', 'cerrada', 'listo'];
function pintarPuerta(d) {
  const b = puertas[d]; if (!b) return;
  const e = estadoPuerta(d);
  if (b.dataset.estado === e) return;
  b.dataset.estado = e;
  ESTADOS.forEach(c => b.classList.toggle(c, c === e));
  if (e !== 'mia') b.classList.remove('open');
}
function pintarPuertas() { for (let d = 1; d <= 24; d++) pintarPuerta(d); }

function ponerPremio(d, url) {
  const b = puertas[d]; if (!b) return;
  const back = b.querySelector('.door-back');
  back.innerHTML = '';
  if (url && /^https?:\/\//i.test(url)) {
    const pi = document.createElement('img');
    pi.src = url; pi.alt = 'Tu sorpresa del día ' + d;
    back.appendChild(pi);
  } else {
    back.innerHTML = '<span class="hand">¡Tuya! 🎁</span><small>Día ' + d + '</small>';
  }
}
function sacudir(b) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }

function renderEvento() {
  const grid = document.getElementById('advGrid');
  if (!grid) return;
  grid.innerHTML = '';
  ADV_IMGS.forEach((src, i) => {
    const d = i + 1;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'door3d';
    b.setAttribute('aria-label', 'Casilla ' + d);

    const back = document.createElement('div');
    back.className = 'door-back';
    back.innerHTML = '<span class="hand">Día ' + d + '</span>';

    const face = document.createElement('div');
    face.className = 'door-face';
    const img = new Image();
    img.src = src; img.alt = 'Día ' + d; img.loading = 'lazy'; img.decoding = 'async';
    img.onerror = () => { face.innerHTML = '<span class="hand">' + d + '</span>'; };
    face.appendChild(img);

    b.appendChild(back);
    b.appendChild(face);
    for (let k = 0; k < 8; k++) { const s = document.createElement('i'); s.className = 'spark'; s.textContent = '✦'; b.appendChild(s); }

    b.onclick = () => {
      const e = estadoPuerta(d);
      if (e === 'pasado')    { sacudir(b); toast('Este día ya pasó 💤'); return; }
      if (e === 'reclamada') { sacudir(b); toast('Alguien ya la reclamó 💔'); return; }
      if (e === 'cerrada')   { sacudir(b); sonidoCerrado(); toast('🔒 Todavía está cerrada'); return; }
      if (e === 'mia') {
        if (!b.classList.contains('open')) ponerPremio(d, misReclamos[d] || ADV_PREMIOS[d]);
        b.classList.toggle('open');
        return;
      }
      abrirModalReclamo(d); // 'listo'
    };
    puertas[d] = b;
    grid.appendChild(b);
  });
  pintarPuertas();
}

// ---- Reclamar una casilla ----
let reclamoDia = 0, reclamando = false;
function abrirModalReclamo(d) {
  reclamoDia = d;
  document.getElementById('reclamoTitulo').textContent = '¡Es tu momento! 🎁';
  document.getElementById('reclamoMsg').classList.add('hidden');
  document.getElementById('reclamoNum').value = '';
  document.getElementById('modalReclamo').classList.remove('hidden');
  setTimeout(() => document.getElementById('reclamoNum').focus(), 120);
}
function cerrarModalReclamo() { document.getElementById('modalReclamo').classList.add('hidden'); reclamando = false; }
function reclamoError(t) { const m = document.getElementById('reclamoMsg'); m.textContent = t; m.classList.remove('hidden'); }

async function enviarReclamo() {
  if (reclamando) return;
  const d = reclamoDia;
  const numero = document.getElementById('reclamoNum').value.trim();
  const digitos = numero.replace(/\D/g, '');
  if (digitos.length < 6 || digitos.length > 16) { reclamoError('Escribí tu número completo 💖'); return; }
  reclamando = true;
  const btn = document.getElementById('reclamoBtn');
  btn.disabled = true; btn.textContent = 'Enviando...';

  const horaPY = new Date().toLocaleString('es-PY', { timeZone: 'America/Asuncion' });
  let r;
  if (API_URL) {
    r = await postAPI({ accion: 'reclamar', dia: d, numero: numero });
  } else if (WEBHOOK_RECLAMO_URL) {
    try {
      const esDiscord = /discord(app)?\.com\/api\/webhooks/i.test(WEBHOOK_RECLAMO_URL);
      const cuerpo = esDiscord
        ? { content: '🎁 **Casilla ' + d + '** reclamada por **' + numero + '** (hora Paraguay: ' + horaPY + ')' }
        : { dia: d, numero: numero, hora_paraguay: horaPY, iso: new Date().toISOString() };
      const resp = await fetch(WEBHOOK_RECLAMO_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
      r = resp.ok ? { ok: true } : { ok: false, error: 'red' };
    } catch (e) { r = { ok: false, error: 'red' }; }
  } else {
    r = { ok: true, local: true }; // prueba sin webhook
  }

  btn.disabled = false; btn.textContent = 'Listo ✨';
  reclamando = false;

  if (r.ok) {
    cerrarModalReclamo();
    misReclamos[d] = r.imagen || ADV_PREMIOS[d] || '';
    guardarJSON('kitty_mis_reclamos', misReclamos);
    pintarPuerta(d);
    ponerPremio(d, misReclamos[d]);
    sonidoExito();
    confetti('confettiGlobal');
    setTimeout(() => puertas[d].classList.add('open'), 150);
    toast(r.local ? '🎁 ¡Abierta! (prueba: no hay servidor configurado)' : '🎁 ¡Es tuya!');
  } else if (r.error === 'ocupado') {
    cerrarModalReclamo();
    srv.reclamados[d] = true; pintarPuerta(d);
    toast('Llegaste tarde: alguien ya la reclamó 💔');
  } else if (r.error === 'cerrado') {
    cerrarModalReclamo();
    sonidoCerrado(); toast('🔒 Todavía está cerrada');
  } else {
    reclamoError('No se pudo enviar. Probá de nuevo en un ratito 💖');
  }
}
document.getElementById('reclamoNum')?.addEventListener('keydown', e => { if (e.key === 'Enter') enviarReclamo(); });
document.getElementById('modalReclamo')?.addEventListener('click', e => { if (e.target.id === 'modalReclamo') cerrarModalReclamo(); });

// ---- Estado compartido (backend) ----
async function refrescarEstado() {
  if (!API_URL || document.hidden) return;
  try {
    const r = await fetch(API_URL + (API_URL.includes('?') ? '&' : '?') + 't=' + Date.now());
    const j = await r.json();
    srv.abiertos = Array.isArray(j.abiertos) ? j.abiertos.map(Number) : null;
    srv.reclamados = {};
    (j.reclamados || []).forEach(x => srv.reclamados[Number(x)] = true);
    srv.petsRestantes = (typeof j.petsRestantes === 'number') ? j.petsRestantes : srv.petsRestantes;
    if (typeof minaInfoPets === 'function') minaInfoPets();
    if (Array.isArray(j.avisos)) { avisos = j.avisos.slice().sort((a, b) => b.ts - a.ts); renderAvisos(); renderBanner(); }
    pintarPuertas();
  } catch (e) {}
}

// ============================================
// ACTUALIZACIONES (avisos)
// ============================================
let avisos = [];
let claveAvisos = '';

function cargarAvisosLocal() { avisos = cargarJSON('kitty_avisos_local', []).sort((a, b) => b.ts - a.ts); }

function crearAviso(a) {
  const card = document.createElement('article');
  card.className = 'card aviso';
  if (a.imagen && /^https:\/\//i.test(a.imagen)) {
    const im = document.createElement('img');
    im.src = a.imagen; im.alt = ''; im.loading = 'lazy';
    card.appendChild(im);
  }
  if (a.texto) { const p = document.createElement('p'); p.className = 'aviso-texto'; p.textContent = a.texto; card.appendChild(p); }
  const pie = document.createElement('div');
  pie.className = 'aviso-pie';
  const t = document.createElement('small');
  t.className = 'hace'; t.dataset.ts = a.ts; t.textContent = hace(a.ts);
  pie.appendChild(t);
  if (claveAvisos) {
    const del = document.createElement('button');
    del.className = 'aviso-del'; del.textContent = '🗑 Borrar';
    del.onclick = () => borrarAviso(a.id);
    pie.appendChild(del);
  }
  card.appendChild(pie);
  return card;
}
function renderAvisos() {
  const box = document.getElementById('avisosList');
  if (!box) return;
  box.innerHTML = '';
  if (!avisos.length) { box.innerHTML = '<div class="card"><p class="center">Todavía no hay avisos 💖</p></div>'; return; }
  avisos.forEach(a => box.appendChild(crearAviso(a)));
}
function renderBanner() {
  const ban = document.getElementById('avisoBanner');
  if (!ban) return;
  const a = avisos[0];
  const visto = localStorage.getItem('kitty_aviso_visto');
  if (!a || String(a.id) === visto) { ban.classList.add('hidden'); return; }
  const img = document.getElementById('avisoBannerImg');
  if (a.imagen && /^https:\/\//i.test(a.imagen)) { img.src = a.imagen; img.classList.remove('hidden'); } else { img.classList.add('hidden'); }
  const txt = a.texto || 'Mirá la novedad 💖';
  document.getElementById('avisoBannerTxt').textContent = txt.length > 110 ? txt.slice(0, 110) + '…' : txt;
  const h = document.getElementById('avisoBannerHace'); h.dataset.ts = a.ts; h.textContent = hace(a.ts);
  ban.classList.remove('hidden');
}
function cerrarBanner() {
  const a = avisos[0];
  if (a) { try { localStorage.setItem('kitty_aviso_visto', String(a.id)); } catch (e) {} }
  document.getElementById('avisoBanner')?.classList.add('hidden');
}

async function entrarAvisos() {
  const v = document.getElementById('avClave').value;
  const err = document.getElementById('avError');
  if (!v) return;
  try {
    if ((await sha256(v)) !== AVISOS_HASH) { err.classList.remove('hidden'); return; }
  } catch (e) { err.textContent = 'Abrí la página con https:// para poder entrar'; err.classList.remove('hidden'); return; }
  err.classList.add('hidden');
  claveAvisos = v;
  document.getElementById('avClave').value = '';
  document.getElementById('avLogin').classList.add('hidden');
  document.getElementById('avForm').classList.remove('hidden');
  document.getElementById('avEstado').textContent = API_URL ? '' : 'Modo local de prueba: los avisos solo los ves vos hasta que configures el backend.';
  renderAvisos();
}
function salirAvisos() {
  claveAvisos = '';
  document.getElementById('avForm').classList.add('hidden');
  document.getElementById('avLogin').classList.remove('hidden');
  renderAvisos();
}
async function publicarAviso() {
  const texto = document.getElementById('avTexto').value.trim();
  const imagen = document.getElementById('avImagen').value.trim();
  const est = document.getElementById('avEstado');
  if (!texto && !imagen) { est.textContent = 'Escribí algo o agregá una imagen 💖'; return; }
  if (imagen && !/^https:\/\//i.test(imagen)) { est.textContent = 'El link de la imagen tiene que empezar con https://'; return; }
  est.textContent = 'Publicando...';
  if (API_URL) {
    const r = await postAPI({ accion: 'publicar', clave: claveAvisos, texto: texto, imagen: imagen });
    if (!r.ok) { est.textContent = r.error === 'clave' ? 'La clave no coincide con la del servidor.' : 'No se pudo publicar. Probá de nuevo.'; return; }
    await refrescarEstado();
  } else {
    avisos.unshift({ id: Date.now(), texto: texto, imagen: imagen, ts: Date.now() });
    guardarJSON('kitty_avisos_local', avisos);
    renderAvisos(); renderBanner();
  }
  document.getElementById('avTexto').value = '';
  document.getElementById('avImagen').value = '';
  est.textContent = '¡Publicado! 📣';
}
async function borrarAviso(id) {
  if (!confirm('¿Borrar este aviso?')) return;
  if (API_URL) {
    const r = await postAPI({ accion: 'eliminar', clave: claveAvisos, id: id });
    if (!r.ok) { toast('No se pudo borrar'); return; }
    await refrescarEstado();
  } else {
    avisos = avisos.filter(a => a.id !== id);
    guardarJSON('kitty_avisos_local', avisos);
    renderAvisos(); renderBanner();
  }
}

// ============================================
// Admin
// ============================================
async function unlockAdmin() {
  const code = document.getElementById('adminCode').value.trim().toLowerCase(); // no importa mayúsculas/minúsculas
  const err = document.getElementById('adminError');
  let ok = false;
  try { ok = (await sha256(code)) === ADMIN_HASH; } catch (e) { err.textContent = 'Abrí la página con https:// para poder entrar'; err.classList.remove('hidden'); return; }
  if (ok) {
    err.classList.add('hidden');
    document.getElementById('admin-lock').classList.add('hidden');
    document.getElementById('admin-panel').classList.remove('hidden');
  } else {
    err.textContent = 'Código incorrecto 😿';
    err.classList.remove('hidden');
  }
}
function lockAdmin() {
  document.getElementById('admin-panel').classList.add('hidden');
  document.getElementById('admin-lock').classList.remove('hidden');
  document.getElementById('adminCode').value = '';
}
document.getElementById('adminCode')?.addEventListener('keydown', e => { if (e.key === 'Enter') unlockAdmin(); });
document.getElementById('avClave')?.addEventListener('keydown', e => { if (e.key === 'Enter') entrarAvisos(); });

// ============================================
// Ruleta
// ============================================
let names = [], mode = 'ganadoras', spinning = false, currentRotation = 0;
const COLORS = ['#FF9EBB', '#FFE27A', '#FFC9DA', '#FFD1E3', '#FFF2B3', '#FFB6CE', '#FFF8E7', '#FFD9E8'];

function cssVar(n) { return getComputedStyle(root).getPropertyValue(n).trim(); }

function renderNames() {
  let list = document.getElementById('nameList');
  list.innerHTML = '';
  names.forEach((n, i) => {
    let d = document.createElement('div');
    d.className = 'chip';
    d.textContent = n;
    let b = document.createElement('button');
    b.textContent = '×';
    b.setAttribute('aria-label', 'Quitar ' + n);
    b.onclick = () => removeName(i);
    d.appendChild(b);
    list.appendChild(d);
  });
  document.getElementById('count').textContent = names.length + (names.length === 1 ? ' nombre' : ' nombres');
  drawWheel();
  renderPreview();
}

function renderPreview() {
  let p = document.getElementById('namesPreview');
  if (!p) return;
  if (names.length === 0) { p.innerHTML = '<p class="small">Agrega nombres y van a aparecer acá con su color 💖</p>'; return; }
  p.innerHTML = '';
  names.forEach((n, i) => {
    let s = document.createElement('span');
    s.className = 'name-dot';
    s.style.background = COLORS[i % COLORS.length];
    s.textContent = n;
    p.appendChild(s);
  });
}

function drawWheel() {
  let cv = document.getElementById('wheelCanvas');
  if (!cv) return;
  let ctx = cv.getContext('2d');
  let cx = 160, cy = 160, R = 155;
  ctx.clearRect(0, 0, 320, 320);

  if (names.length === 0) {
    ctx.fillStyle = cssVar('--pink-3') || '#FFEEF3';
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = cssVar('--pink-deep') || '#E9457C';
    ctx.textAlign = 'center';
    ctx.font = '700 28px "Patrick Hand", cursive';
    ctx.fillText('Agrega nombres', cx, cy - 6);
    ctx.font = '700 18px "Patrick Hand", cursive';
    ctx.fillText('💖 para girar 💖', cx, cy + 22);
    return;
  }

  let seg = Math.PI * 2 / names.length;
  let line = cssVar('--paper') || '#fff';
  names.forEach((n, i) => {
    let a0 = i * seg - Math.PI / 2, a1 = (i + 1) * seg - Math.PI / 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath();
    ctx.fillStyle = COLORS[i % COLORS.length]; ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 3; ctx.stroke();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a0 + seg / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#2b1d22';
    ctx.font = '700 16px "Patrick Hand", cursive';
    let short = n.length > 12 ? n.slice(0, 12) + '…' : n;
    ctx.fillText(short, R - 14, 6);
    ctx.restore();
  });
}

function addName() {
  let inp = document.getElementById('nameInput');
  let v = inp.value.trim();
  if (!v) return;
  names.push(v); inp.value = ''; renderNames(); inp.focus();
}
function addBulk() {
  let inp = document.getElementById('bulkInput');
  let parts = inp.value.split(',').map(s => s.trim()).filter(Boolean);
  if (!parts.length) return;
  names.push(...parts); inp.value = ''; renderNames();
}
function removeName(i) { names.splice(i, 1); renderNames(); }

function setMode(m) {
  mode = m;
  document.getElementById('modeGanadoras').className = 'btn flex1 ' + (m === 'ganadoras' ? 'pink' : 'white');
  document.getElementById('modeEliminatorias').className = 'btn flex1 ' + (m === 'eliminatorias' ? 'pink' : 'white');
}
function openRoulette() { document.getElementById('roulette').classList.remove('hidden'); document.body.style.overflow = 'hidden'; drawWheel(); }
function closeRoulette() { document.getElementById('roulette').classList.add('hidden'); document.body.style.overflow = ''; }

function clearAll() {
  names = []; renderNames();
  document.getElementById('winnersList').innerHTML = '<p class="small">Aún no hay ganadoras.</p>';
  document.getElementById('eliminatedList').innerHTML = '<p class="small">Aún no hay eliminadas.</p>';
  document.getElementById('result').textContent = '¡Acá va a salir la ganadora!';
  document.getElementById('winnerBig').classList.add('hidden');
}

function confetti(layerId) {
  let c = document.getElementById(layerId || 'confetti');
  if (!c) return;
  c.innerHTML = '';
  const cols = ['#FF6F9C', '#FFC9DA', '#FFE27A', '#FFFFFF', '#E23A4B', '#34a853'];
  for (let i = 0; i < 90; i++) {
    let d = document.createElement('div');
    d.className = 'confetti';
    d.style.left = Math.random() * 100 + '%';
    d.style.animationDelay = (Math.random() * 0.6) + 's';
    d.style.animationDuration = (2.4 + Math.random() * 1.4) + 's';
    d.style.background = cols[i % cols.length];
    d.style.width = (7 + Math.random() * 6) + 'px';
    c.appendChild(d);
  }
  setTimeout(() => c.innerHTML = '', 4200);
}

function addTo(listId, html) {
  let el = document.getElementById(listId);
  if (el.textContent.includes('Aún no hay')) el.innerHTML = '';
  let p = document.createElement('p');
  p.textContent = html;
  el.appendChild(p);
}

function spin() {
  let wrap = document.getElementById('wheelWrap');
  let res = document.getElementById('result');
  if (spinning) return;
  if (names.length === 0) {
    res.textContent = 'Agrega nombres primero 💖';
    wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake');
    return;
  }
  spinning = true;
  wrap.classList.add('spinning');
  document.getElementById('winnerBig').classList.add('hidden');

  let cv = document.getElementById('wheelCanvas');
  let extra = 360 * 5 + Math.floor(Math.random() * 360);
  currentRotation += extra;
  cv.style.transform = 'rotate(' + currentRotation + 'deg)';

  setTimeout(() => {
    let finalDeg = currentRotation % 360;
    let pointerDeg = (360 - finalDeg) % 360;
    let segDeg = 360 / names.length;
    let idx = Math.floor(pointerDeg / segDeg) % names.length;
    let picked = names[idx];
    let big = document.getElementById('winnerBig');

    if (mode === 'ganadoras') {
      res.textContent = '¡Ganadora!';
      big.textContent = '🎉 ' + picked + ' 🎉';
      big.classList.remove('hidden');
      addTo('winnersList', '🏆 ' + picked);
      confetti();
    } else {
      if (names.length === 2) {
        let winner = names.find(n => n !== picked);
        res.textContent = '¡Ganadora final!';
        big.textContent = '🎉 ' + winner + ' 🎉';
        big.classList.remove('hidden');
        addTo('eliminatedList', '💔 ' + picked);
        addTo('winnersList', '🏆 ' + winner);
        names = []; renderNames();
        confetti();
      } else if (names.length === 1) {
        res.textContent = '¡Ganadora!';
        big.textContent = '🎉 ' + picked + ' 🎉';
        big.classList.remove('hidden');
        confetti();
      } else {
        res.textContent = 'Eliminada: ' + picked;
        big.classList.add('hidden');
        addTo('eliminatedList', '💔 ' + picked);
        names.splice(idx, 1);
        renderNames();
      }
    }
    wrap.classList.remove('spinning');
    spinning = false;
  }, 2600);
}

document.getElementById('nameInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') addName(); });
document.getElementById('bulkInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') addBulk(); });

// ============================================
// Header compacto al bajar
// ============================================
(function () {
  const top = document.querySelector('.top');
  if (!top) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { top.classList.toggle('scrolled', window.scrollY > 40); ticking = false; });
  }, { passive: true });
})();

// ============================================
// Arranque
// ============================================
setTheme(root.getAttribute('data-theme') || 'light', false);
drawWheel();
renderPreview();
renderEvento();
cargarAvisosLocal();
renderAvisos();
renderBanner();
refrescarEstado();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawWheel);

// cada segundo: puertas que se abren a su hora + "hace X" de los avisos
setInterval(() => {
  pintarPuertas();
  document.querySelectorAll('.hace[data-ts]').forEach(el => { el.textContent = hace(Number(el.dataset.ts)); });
}, 1000);
// cada 15 segundos: pregunta al backend (quién reclamó, avisos nuevos)
setInterval(refrescarEstado, 15000);


// ============================================
// INTRO en blanco y negro: "Plevark Ecosystem" X "Kitty Flowers Community"
// ============================================
const INTRO_UNA_VEZ = false; // true = solo se muestra una vez por visita (al recargar no vuelve a salir)
(function intro() {
  const el = document.getElementById('intro');
  if (!el) return;
  try { if (INTRO_UNA_VEZ && sessionStorage.getItem('kitty_intro') === '1') { el.remove(); return; } } catch (e) {}

  document.body.style.overflow = 'hidden';

  // estrellitas
  const st = document.getElementById('introStars');
  for (let i = 0; i < 42; i++) {
    const s = document.createElement('i');
    s.className = 'intro-star';
    const z = 1 + Math.random() * 2.4;
    s.style.cssText = 'left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;width:' + z + 'px;height:' + z + 'px;--d:' + (2 + Math.random() * 3) + 's;--dl:' + (Math.random() * 3) + 's';
    st.appendChild(s);
  }

  let cerrada = false, timer;
  window.cerrarIntro = function () {
    if (cerrada) return;
    cerrada = true;
    clearTimeout(timer);
    el.classList.add('salida');
    document.body.style.overflow = '';
    try { sessionStorage.setItem('kitty_intro', '1'); } catch (e) {}
    setTimeout(() => el.remove(), 1000);
  };
  el.addEventListener('click', () => window.cerrarIntro());
  document.addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Enter') window.cerrarIntro(); });

  // si una imagen no carga, se muestra la inicial en un círculo
  function fallback(im) {
    const f = document.createElement('span');
    f.className = 'intro-fallback';
    f.textContent = (im.alt || '?').charAt(0);
    im.replaceWith(f);
  }
  const imgs = [...el.querySelectorAll('img')];
  const cargas = imgs.map(im => new Promise(res => {
    if (im.complete) { if (im.naturalWidth === 0) fallback(im); res(); return; }
    im.addEventListener('load', res, { once: true });
    im.addEventListener('error', () => { fallback(im); res(); }, { once: true });
  }));

  // arranca cuando cargan las imágenes (máximo 2.5 s de espera)
  const reducido = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  Promise.race([Promise.all(cargas), new Promise(r => setTimeout(r, 2500))]).then(() => {
    el.classList.add('go');
    timer = setTimeout(window.cerrarIntro, reducido ? 2200 : 7400);
  });
})();


// ============================================
// EVENTO: las 2 columnas (Adviento / Minar)
// ============================================
const $ = id => document.getElementById(id);

function evAbrir(w) {
  $('evHub').classList.add('hidden');
  $('evAdviento').classList.toggle('hidden', w !== 'adviento');
  $('evMinar').classList.toggle('hidden', w !== 'mina');
  if (w === 'mina') minaEntrar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function evVolver() {
  $('evAdviento').classList.add('hidden');
  $('evMinar').classList.add('hidden');
  $('evHub').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// MINAR  ⛏️  (BETA / TESTER)
// ============================================
// ╔══════════════════════════════════════════╗
// ║  AJUSTES DEL JUEGO (podés cambiar todo)  ║
// ╚══════════════════════════════════════════╝
const MINA_COOLDOWN_MS = 4 * 60 * 1000;   // espera SOLO si te toca una pet
const MINA_INTENTO_MS  = 2300;            // mínimo entre una tirada de pet y otra
const FURIA_GOLPE = 0.16;                 // % de furia por golpe (los críticos ×3). Más bajo = más difícil
const FURIA_CAIDA = 0.9;                  // % de furia que se pierde por segundo si parás más de 2 s
const FURIA_BLOQUES = 20;                 // bloques que rompe la furia
let   RACHA_OBJ = 8 * 60 * 1000;          // tiempo picando SIN PARAR para llenar la racha (el backend manda el real)
const RACHA_CAIDA = 4;                    // la racha baja 4 veces más rápido de lo que sube

// ---- 30 minerales reales ----
// M(id, nombre, pico necesario, vida, plata, qué tan común, color roca, color mineral, estilo, brilla)
const M = (id, n, tier, hp, val, w, roca, ore, est, glow) => ({ id, n, tier, hp, val, w, roca, ore, est, glow: !!glow });
const MATS = [
  M('caliza',      'Caliza',          0, 10,  2,      50,  '#c9c1ae', '#efe8d6', 'granos'),
  M('carbon',      'Carbón',          0, 12,  5,      26,  '#58544e', '#16130f', 'veta'),
  M('cuarzo',      'Cuarzo',          1, 16,  9,      18,  '#9b968c', '#f4f0ff', 'cristal'),
  M('azufre',      'Azufre',          1, 14,  12,     14,  '#8c8574', '#f2d83a', 'cristal'),
  M('cobre',       'Cobre',           1, 18,  18,     16,  '#7d746b', '#c8693a', 'pepita'),
  M('estano',      'Estaño',          2, 24,  28,     12,  '#85827e', '#c9ccd0', 'veta'),
  M('hematita',    'Hierro (hematita)',2,28,  38,     14,  '#6b625d', '#9a3a30', 'veta'),
  M('galena',      'Plomo (galena)',  2, 28,  34,     12,  '#767274', '#8f98a8', 'cristal'),
  M('fluorita',    'Fluorita',        2, 30,  60,     8,   '#7a7580', '#9a5df0', 'cristal', 1),
  M('plata',       'Plata',           3, 40,  110,    8,   '#7b7a7d', '#e6e8ee', 'veta'),
  M('lapislazuli', 'Lapislázuli',     3, 38,  140,    6,   '#6d6a72', '#2b52c9', 'granos'),
  M('jade',        'Jade',            3, 40,  160,    5,   '#6a6f66', '#3fbf7f', 'gema'),
  M('oro',         'Oro',             3, 46,  240,    6,   '#7a7268', '#ffcf3a', 'pepita', 1),
  M('cobalto',     'Cobalto',         4, 60,  330,    6,   '#5e6572', '#2d6bd6', 'cristal', 1),
  M('amatista',    'Amatista',        4, 62,  450,    5,   '#6d6475', '#a35ee0', 'cristal', 1),
  M('topacio',     'Topacio',         4, 64,  560,    4,   '#76695e', '#f0a63a', 'gema', 1),
  M('platino',     'Platino',         4, 78,  900,    3,   '#6e7176', '#dfe6ee', 'pepita'),
  M('titanio',     'Titanio',         5, 110, 1400,   4,   '#5d6068', '#a9b4c4', 'veta'),
  M('zafiro',      'Zafiro',          5, 120, 2200,   2.5, '#5d6270', '#2a63ff', 'gema', 1),
  M('rubi',        'Rubí',            5, 120, 2400,   2.5, '#6a5f60', '#e0173f', 'gema', 1),
  M('esmeralda',   'Esmeralda',       6, 170, 4300,   2.2, '#5f6a64', '#1fd47a', 'cristal', 1),
  M('tungsteno',   'Tungsteno',       6, 190, 3600,   3,   '#4e5058', '#8a8f9a', 'pepita'),
  M('opalo',       'Ópalo negro',     6, 180, 5600,   1.5, '#4a4650', '#38e0c8', 'gema', 1),
  M('diamante',    'Diamante',        7, 300, 11000,  2,   '#5b6068', '#aef4ff', 'gema', 1),
  M('uranio',      'Uranio',          7, 280, 9000,   1.5, '#4f5a4a', '#8dff3a', 'cristal', 1),
  M('alejandrita', 'Alejandrita',     8, 480, 30000,  1.2, '#575a6a', '#35d49a', 'gema', 1),
  M('painita',     'Painita',         8, 520, 48000,  0.8, '#5f4f4c', '#d03a2a', 'cristal', 1),
  M('netherita',   'Netherita',       8, 600, 70000,  0.7, '#5a3a3a', '#9a6a44', 'veta', 1),
  M('meteorito',   'Meteorito',       9, 900, 220000, 0.6, '#3c3a40', '#d8dce6', 'pepita', 1),
  M('materiaoscura','Materia oscura', 9, 1200,600000, 0.3, '#1d1030', '#b04cff', 'cristal', 1)
];
const MAT_RARO = 70;   // desde esta plata cuenta como "raro" (el detector lo hace más frecuente)

const PICOS = [
  { n: 'Pico de madera',    e: '🪵', dmg: 1,    precio: 0 },
  { n: 'Pico de piedra',    e: '🪨', dmg: 2,    precio: 150 },
  { n: 'Pico de cobre',     e: '🟠', dmg: 3.5,  precio: 900 },
  { n: 'Pico de hierro',    e: '⚙️', dmg: 5.5,  precio: 5000 },
  { n: 'Pico de acero',     e: '🔩', dmg: 8,    precio: 22000 },
  { n: 'Pico de titanio',   e: '🛡️', dmg: 12,   precio: 90000 },
  { n: 'Pico de tungsteno', e: '⚫', dmg: 18,   precio: 350000 },
  { n: 'Pico de diamante',  e: '💎', dmg: 26,   precio: 1400000 },
  { n: 'Pico de netherita', e: '🔥', dmg: 40,   precio: 6000000 },
  { n: 'Pico de plasma',    e: '⚡', dmg: 70,   precio: 25000000 }
];
const DETECTORES = [
  { n: 'Sin detector',          precio: 0 },
  { n: 'Detector básico',       precio: 400 },
  { n: 'Detector de cobre',     precio: 2000 },
  { n: 'Detector de hierro',    precio: 9000 },
  { n: 'Detector de acero',     precio: 35000 },
  { n: 'Detector de titanio',   precio: 130000 },
  { n: 'Detector de diamante',  precio: 480000 },
  { n: 'Detector de netherita', precio: 1800000 },
  { n: 'Detector cuántico',     precio: 7000000 }
];
// Equipo permanente (se compra por niveles)
const EQUIPO = {
  guantes:  { n: 'Guantes de minero',   e: '🧤', precios: [800, 4000, 20000, 100000, 500000],     d: '+3 % de golpe crítico por nivel' },
  casco:    { n: 'Casco con linterna',  e: '⛑️', precios: [1500, 8000, 40000, 200000, 900000],   d: 'Más luz y +10 % de minerales raros por nivel' },
  contrato: { n: 'Contrato de venta',   e: '📜', precios: [1000, 6000, 30000, 150000, 700000],    d: '+10 % de plata por mineral por nivel' },
  cinta:    { n: 'Cinta de furia',      e: '🥋', precios: [2000, 10000, 50000, 250000, 1000000],  d: 'La furia carga +12 % más rápido y baja más lento' }
};
// Consumibles
const ITEMS = {
  dinamita: { n: 'Dinamita',         e: '🧨', precio: 700,  d: 'Rompe el bloque de inmediato' },
  tnt:      { n: 'Pack TNT',         e: '💥', precio: 3000, d: 'Rompe 5 bloques de golpe' },
  elixir:   { n: 'Elixir de furia',  e: '🧪', precio: 2000, d: '+35 % de furia al instante' }
};
const RAREZA = {
  comun:      { n: 'Común',      c: '#8e9aa6' },
  rara:       { n: 'Rara',       c: '#3b9cff' },
  epica:      { n: 'Épica',      c: '#b45cff' },
  legendaria: { n: 'Legendaria', c: '#ffb400' }
};

// ---- Estado guardado en este dispositivo (TESTER: no es real) ----
let mina = Object.assign({ money: 0, pico: 0, det: 0, inv: {}, rotos: 0, pets: {} }, cargarJSON('kitty_mina2', {}));
mina.eq = Object.assign({ guantes: 0, casco: 0, contrato: 0, cinta: 0 }, mina.eq || {});
mina.items = Object.assign({ dinamita: 0, tnt: 0, elixir: 0 }, mina.items || {});
let cdFin = Number(cargarJSON('kitty_mina_cd', 0)) || 0;
let petPend = cargarJSON('kitty_pet_pend', null);
if (petPend && petPend.exp < Date.now()) { petPend = null; guardarJSON('kitty_pet_pend', null); }

let pid = '';
try { pid = localStorage.getItem('kitty_pid') || ''; } catch (e) {}
if (!/^[A-Za-z0-9_-]{8,48}$/.test(pid)) {
  pid = 'k' + Array.from({ length: 22 }, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]).join('');
  try { localStorage.setItem('kitty_pid', pid); } catch (e) {}
}

function guardarMina() { guardarJSON('kitty_mina2', mina); }
function plata(n) { return Number(n).toLocaleString('es-PY'); }
function abrev(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2).replace(/\.?0+$/, '') + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M';
  if (n >= 1e4) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'k';
  return plata(Math.round(n));
}
function enCooldown() { return Date.now() < cdFin; }
function valorDe(m) { return Math.round(m.val * (1 + 0.1 * mina.eq.contrato)); }

// ---- Utilidades de dibujo ----
function rng(seed) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hexRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function cl(v) { return Math.max(0, Math.min(255, v | 0)); }
function sh(hex, a) { const c = hexRgb(hex); return 'rgb(' + cl(c[0] + a) + ',' + cl(c[1] + a) + ',' + cl(c[2] + a) + ')'; }
function rgba(hex, a) { const c = hexRgb(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
function rrPath(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

// ---- Elegir qué mineral sale ----
function elegirMat() {
  const pool = MATS.filter(m => m.tier <= mina.pico).map(m => {
    let w = m.w; const d = mina.pico - m.tier;
    if (d >= 4) w *= 0.04; else if (d >= 2) w *= 0.2;               // lo básico se vuelve raro al mejorar el pico
    if (m.val >= MAT_RARO) w *= 1 + 0.3 * mina.det + 0.1 * mina.eq.casco;
    return { m: m, w: w };
  });
  let r = Math.random() * pool.reduce((a, p) => a + p.w, 0);
  for (const p of pool) { r -= p.w; if (r <= 0) return p.m; }
  return pool[0].m;
}

// ---- El bloque actual ----
let bloque = null;
function minaNuevoBloque() {
  const mat = elegirMat(), seed = (Math.random() * 1e9) | 0, rr = rng(seed + 77), grietas = [];
  for (let i = 0; i < 11; i++) {
    let a = i * (Math.PI * 2 / 11) + rr() * 0.5, x = 160 + rr() * 30 - 15, y = 160 + rr() * 30 - 15; const pts = [[x, y]];
    for (let k = 0; k < 7; k++) { a += rr() * 0.9 - 0.45; const l = 22 + rr() * 22; x += Math.cos(a) * l; y += Math.sin(a) * l; pts.push([x, y]); }
    grietas.push(pts);
  }
  bloque = { mat: mat, hp: mat.hp, max: mat.hp, seed: seed, grietas: grietas, cv: null };
  const wrap = $('minaBlockWrap');
  if (wrap) {
    wrap.style.setProperty('--glow', mat.ore);
    wrap.classList.toggle('raro', mat.val >= MAT_RARO);
    wrap.classList.remove('nuevo'); void wrap.offsetWidth; wrap.classList.add('nuevo');
  }
  minaDibujar(); pintarHp();
  if ($('minaName')) { $('minaName').textContent = mat.n; $('minaSub').textContent = 'Vale $' + plata(valorDe(mat)) + ' · pide ' + PICOS[mat.tier].n.toLowerCase(); }
}

// ---- Dibujo realista del bloque (se pinta 1 vez y se guarda) ----
function dibujarMineral(c, m, r, S) {
  const o = m.ore;
  const glow = (col, b) => { if (m.glow) { c.shadowColor = col; c.shadowBlur = b || 16; } };
  const noglow = () => { c.shadowBlur = 0; c.shadowColor = 'transparent'; };
  const pt = () => [34 + r() * (S - 68), 34 + r() * (S - 68)];

  if (m.est === 'granos') {
    const n = m.id === 'caliza' ? 150 : 100;
    for (let i = 0; i < n; i++) { const p = pt(), s = 2 + r() * 7; c.fillStyle = rgba(o, 0.5 + r() * 0.5); glow(o, 8); c.fillRect(p[0], p[1], s, s * (0.6 + r() * 0.8)); }
    noglow();
    if (m.id === 'lapislazuli') for (let i = 0; i < 26; i++) { const p = pt(); c.fillStyle = '#ffd86a'; c.fillRect(p[0], p[1], 2.5, 2.5); }
  } else if (m.est === 'veta') {
    for (let k = 0; k < 3; k++) {
      let x = -10, y = 40 + r() * (S - 80); const pts = [[x, y]];
      while (x < S + 10) { x += 26 + r() * 30; y += r() * 56 - 28; pts.push([x, y]); }
      const lw = 4 + r() * 7;
      const trazo = (dy) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1] + dy) : c.moveTo(p[0], p[1] + dy)); c.stroke(); };
      c.lineJoin = 'round'; c.lineCap = 'round';
      c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = lw + 4; trazo(3);
      glow(o, 14); c.strokeStyle = o; c.lineWidth = lw; trazo(0); noglow();
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.6; trazo(-lw / 3);
    }
  } else if (m.est === 'pepita') {
    const n = 8 + (r() * 5 | 0);
    for (let i = 0; i < n; i++) {
      const p = pt(), rad = 8 + r() * 15, g = c.createRadialGradient(p[0] - rad * 0.35, p[1] - rad * 0.35, 1, p[0], p[1], rad);
      g.addColorStop(0, sh(o, 90)); g.addColorStop(0.45, o); g.addColorStop(1, sh(o, -80));
      c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(p[0] + 3, p[1] + 5, rad, rad * 0.8, 0, 0, 6.3); c.fill();
      glow(o, 14); c.fillStyle = g; c.beginPath(); c.ellipse(p[0], p[1], rad, rad * (0.7 + r() * 0.3), r() * 3, 0, 6.3); c.fill(); noglow();
      c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(p[0] - rad * 0.35, p[1] - rad * 0.4, rad * 0.16, 0, 6.3); c.fill();
    }
    if (m.id === 'cobre') for (let i = 0; i < 40; i++) { const p = pt(); c.fillStyle = rgba('#3fa58a', 0.55); c.fillRect(p[0], p[1], 3 + r() * 4, 3 + r() * 3); }   // pátina verde
  } else if (m.est === 'cristal') {
    const grupos = 4 + (r() * 2 | 0);
    for (let g = 0; g < grupos; g++) {
      const p = pt(), n = 3 + (r() * 3 | 0);
      for (let j = 0; j < n; j++) {
        const a = -Math.PI / 2 + (r() * 2 - 1) * 1.15, len = 26 + r() * 50, wid = 8 + r() * 10;
        const dx = Math.cos(a), dy = Math.sin(a), px = -dy, py = dx;
        const bx = p[0], by = p[1], tx = bx + dx * len, ty = by + dy * len;
        const s1 = [bx + dx * len * 0.78 + px * wid * 0.5, by + dy * len * 0.78 + py * wid * 0.5];
        const s2 = [bx + dx * len * 0.78 - px * wid * 0.5, by + dy * len * 0.78 - py * wid * 0.5];
        const gr = c.createLinearGradient(bx - px * wid / 2, by - py * wid / 2, bx + px * wid / 2, by + py * wid / 2);
        gr.addColorStop(0, sh(o, 70)); gr.addColorStop(0.55, o); gr.addColorStop(1, sh(o, -70));
        glow(o, 18); c.fillStyle = gr;
        c.beginPath(); c.moveTo(bx - px * wid / 2, by - py * wid / 2); c.lineTo(s2[0], s2[1]); c.lineTo(tx, ty); c.lineTo(s1[0], s1[1]); c.lineTo(bx + px * wid / 2, by + py * wid / 2); c.closePath(); c.fill(); noglow();
        c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(bx, by); c.lineTo(tx, ty); c.stroke();
        c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(s2[0], s2[1]); c.lineTo(tx, ty); c.stroke();
      }
    }
  } else if (m.est === 'gema') {
    const n = 2 + (r() * 2 | 0), pts5 = [[0, -1], [0.85, -0.25], [0.55, 0.95], [-0.55, 0.95], [-0.85, -0.25]], br = [70, 15, -35, -70, 30];
    for (let i = 0; i < n; i++) {
      const p = pt(), s = 26 + r() * 20, ang = (r() - 0.5) * 0.7;
      c.save(); c.translate(p[0], p[1]); c.rotate(ang);
      glow(o, 22);
      c.fillStyle = o; c.beginPath(); pts5.forEach((q, k) => k ? c.lineTo(q[0] * s, q[1] * s) : c.moveTo(q[0] * s, q[1] * s)); c.closePath(); c.fill(); noglow();
      for (let k = 0; k < 5; k++) {
        const a = pts5[k], b = pts5[(k + 1) % 5];
        c.fillStyle = sh(o, br[k]); c.beginPath(); c.moveTo(0, -0.1 * s); c.lineTo(a[0] * s, a[1] * s); c.lineTo(b[0] * s, b[1] * s); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1; c.stroke();
      }
      c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(-0.3 * s, -0.45 * s, s * 0.08, 0, 6.3); c.fill();
      c.restore();
    }
  }
}
function pintarBloque(b) {
  const S = 320, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d'), r = rng(b.seed), m = b.mat;
  c.save(); rrPath(c, 0, 0, S, S, 18); c.clip();
  const g = c.createLinearGradient(0, 0, S, S);
  g.addColorStop(0, sh(m.roca, 24)); g.addColorStop(0.5, sh(m.roca, 0)); g.addColorStop(1, sh(m.roca, -30));
  c.fillStyle = g; c.fillRect(0, 0, S, S);
  for (let i = 0; i < 6; i++) {                                   // estratos de la roca
    const y0 = r() * S; c.strokeStyle = r() < 0.5 ? 'rgba(0,0,0,' + (0.06 + r() * 0.07) + ')' : 'rgba(255,255,255,' + (0.05 + r() * 0.06) + ')';
    c.lineWidth = 2 + r() * 6; c.beginPath(); c.moveTo(0, y0);
    for (let x = 0; x <= S; x += 40) c.lineTo(x, y0 + Math.sin(x * 0.03 + i) * 9 + (r() * 6 - 3));
    c.stroke();
  }
  for (let i = 0; i < 2600; i++) {                                // grano fino
    const s = 0.6 + r() * 2.6;
    c.fillStyle = r() < 0.5 ? 'rgba(0,0,0,' + (0.05 + r() * 0.12) + ')' : 'rgba(255,255,255,' + (0.04 + r() * 0.1) + ')';
    c.fillRect(r() * S, r() * S, s, s);
  }
  for (let i = 0; i < 16; i++) {                                  // poros
    const x = r() * S, y = r() * S, rx = 3 + r() * 8, ry = 2 + r() * 5, rot = r() * 3;
    c.fillStyle = 'rgba(0,0,0,.24)'; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 6.3); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 1; c.beginPath(); c.ellipse(x, y + 1, rx, ry, rot, 0.2, 2.9); c.stroke();
  }
  dibujarMineral(c, m, r, S);
  const rg = c.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S * 0.78);   // sombra en los bordes
  rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = rg; c.fillRect(0, 0, S, S);
  const lg = c.createLinearGradient(0, 0, S * 0.7, S * 0.7);                           // luz de arriba a la izquierda
  lg.addColorStop(0, 'rgba(255,255,255,.3)'); lg.addColorStop(0.35, 'rgba(255,255,255,0)'); c.fillStyle = lg; c.fillRect(0, 0, S, S);
  c.restore();
  rrPath(c, 3, 3, S - 6, S - 6, 16); c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 6; c.stroke();
  rrPath(c, 8, 8, S - 16, S - 16, 12); c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 2; c.stroke();
  b.cv = cv;
}
function minaDibujar() {
  const cv = $('minaCv'); if (!cv || !bloque) return;
  const c = cv.getContext('2d'); c.clearRect(0, 0, 320, 320);
  if (!bloque.cv) pintarBloque(bloque);
  c.drawImage(bloque.cv, 0, 0);
  const dm = 1 - bloque.hp / bloque.max, etapa = Math.min(11, Math.floor(dm * 12));
  if (etapa > 0) {
    c.save(); rrPath(c, 0, 0, 320, 320, 18); c.clip();
    c.fillStyle = 'rgba(0,0,0,' + (dm * 0.3).toFixed(2) + ')'; c.fillRect(0, 0, 320, 320);
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (let i = 0; i < etapa; i++) {
      const p = bloque.grietas[i]; if (!p) break;
      const trazo = (dx, dy) => { c.beginPath(); p.forEach((q, k) => k ? c.lineTo(q[0] + dx, q[1] + dy) : c.moveTo(q[0] + dx, q[1] + dy)); c.stroke(); };
      c.strokeStyle = 'rgba(8,4,8,.88)'; c.lineWidth = 4; trazo(0, 0);
      c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 1.2; trazo(-1.5, -1.5);
    }
    c.restore();
  }
}
function pintarHp() {
  const el = $('minaHp'); if (!el || !bloque) return;
  const p = Math.max(0, bloque.hp / bloque.max);
  el.style.width = (p * 100) + '%';
  el.style.background = p > 0.5 ? '#4cd06d' : p > 0.25 ? '#ffd84d' : '#ff5a6e';
}

// ---- Partículas: esquirlas de roca y brillos ----
let partic = [], fxOn = false;
function chispas(n, colores, vel, x, y) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = (0.4 + Math.random()) * (vel || 4), brillo = Math.random() < 0.35;
    partic.push({ x: x == null ? 160 : x, y: y == null ? 160 : y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2.5, l: 26 + Math.random() * 22, s: brillo ? 5 + Math.random() * 6 : 4 + Math.random() * 9, c: colores[i % colores.length], t: brillo ? 'b' : 'r', rot: Math.random() * 6, vr: Math.random() * 0.4 - 0.2 });
  }
  if (!fxOn) { fxOn = true; requestAnimationFrame(fxLoop); }
}
function fxLoop() {
  const fx = $('minaFx'); if (!fx) { fxOn = false; return; }
  const c = fx.getContext('2d');
  c.clearRect(0, 0, 320, 320);
  partic = partic.filter(p => p.l > 0);
  partic.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.4; p.l--; p.rot += p.vr;
    c.save(); c.globalAlpha = Math.min(1, p.l / 14); c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = p.c;
    c.beginPath();
    if (p.t === 'b') { const s = p.s; c.shadowColor = p.c; c.shadowBlur = 8; c.moveTo(0, -s); c.lineTo(s * 0.25, -s * 0.25); c.lineTo(s, 0); c.lineTo(s * 0.25, s * 0.25); c.lineTo(0, s); c.lineTo(-s * 0.25, s * 0.25); c.lineTo(-s, 0); c.lineTo(-s * 0.25, -s * 0.25); }
    else { const s = p.s; c.moveTo(-s, s * 0.6); c.lineTo(s, s * 0.2); c.lineTo(0, -s); }
    c.closePath(); c.fill(); c.restore();
  });
  if (partic.length) requestAnimationFrame(fxLoop); else fxOn = false;
}
function flotar(txt, cls, ev) {
  const wrap = $('minaBlockWrap'), box = $('minaFloat'); if (!wrap || !box) return;
  const rc = wrap.getBoundingClientRect();
  let x = rc.width / 2, y = rc.height / 3;
  if (ev && ev.clientX) { x = ev.clientX - rc.left; y = ev.clientY - rc.top; }
  const s = document.createElement('span');
  s.className = 'flota ' + (cls || ''); s.textContent = txt;
  s.style.left = x + 'px'; s.style.top = y + 'px';
  box.appendChild(s);
  setTimeout(() => s.remove(), 1000);
}
function sacudir(ms) { const st = $('minaStage'); st.classList.remove('sacude'); void st.offsetWidth; st.classList.add('sacude'); setTimeout(() => st.classList.remove('sacude'), ms || 450); }

// ---- Sonidos ----
function sonGolpe() {
  try {
    const ctx = getAudio(); if (!ctx) return;
    const t = ctx.currentTime, len = Math.floor(ctx.sampleRate * 0.08);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const s = ctx.createBufferSource(); s.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700 + Math.random() * 700;
    const g = ctx.createGain(); g.gain.value = 0.5;
    s.connect(f); f.connect(g); g.connect(ctx.destination); s.start(t);
  } catch (e) {}
}
function sonRoto(raro) {
  try {
    const ctx = getAudio(); if (!ctx) return;
    const t = ctx.currentTime, notas = raro ? [784, 988, 1175, 1568] : [330, 262];
    notas.forEach((fr, i) => {
      const o = ctx.createOscillator(); o.type = raro ? 'triangle' : 'square'; o.frequency.value = fr;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t + i * 0.07);
      g.gain.exponentialRampToValueAtTime(raro ? 0.28 : 0.12, t + i * 0.07 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.07 + 0.25);
      o.connect(g); g.connect(ctx.destination); o.start(t + i * 0.07); o.stop(t + i * 0.07 + 0.3);
    });
  } catch (e) {}
}
function sonBoom() {
  try {
    const ctx = getAudio(); if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.6);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.75);
    [523, 659, 784, 1047, 1319].forEach((f, i) => {
      const q = ctx.createOscillator(); q.type = 'triangle'; q.frequency.value = f;
      const h = ctx.createGain(); h.gain.setValueAtTime(0.0001, t + 0.3 + i * 0.06); h.gain.exponentialRampToValueAtTime(0.25, t + 0.32 + i * 0.06); h.gain.exponentialRampToValueAtTime(0.001, t + 0.7 + i * 0.06);
      q.connect(h); h.connect(ctx.destination); q.start(t + 0.3 + i * 0.06); q.stop(t + 0.8 + i * 0.06);
    });
  } catch (e) {}
}

// ============================================
// ANTICLICKER 🤖 (se puede picar rápido, pero se detectan los robots)
// ============================================
let clicks = [], anti = cargarJSON('kitty_anti', { n: 0, t: 0 }), bloqueoAnti = Number(cargarJSON('kitty_anti_hasta', 0)) || 0;
function marcarBot(motivo) {
  if (Date.now() - anti.t > 3600000) anti.n = 0;       // pasada 1 hora sin problemas, se perdona
  anti.n++; anti.t = Date.now();
  const seg = [20, 60, 300, 900][Math.min(anti.n - 1, 3)];
  bloqueoAnti = Date.now() + seg * 1000;
  guardarJSON('kitty_anti', anti); guardarJSON('kitty_anti_hasta', bloqueoAnti);
  clicks = []; furia = 0; rachaMs = 0;
  if (API_URL) postAPI({ accion: 'bot', pid: pid, motivo: motivo });
  sonidoCerrado(); minaTick();
}
function clicOk(ev) {
  if (ev && ev.isTrusted === false) { marcarBot('sintetico'); return false; }      // clic falso hecho por un script
  const t = performance.now();
  if (clicks.length && t - clicks[clicks.length - 1].t > 1500) clicks = [];
  clicks.push({ t: t, x: ev ? ev.clientX : -1, y: ev ? ev.clientY : -1 });
  if (clicks.length > 40) clicks.shift();
  if (clicks.length < 24) return true;
  const iv = []; for (let i = 1; i < clicks.length; i++) iv.push(clicks[i].t - clicks[i - 1].t);
  const media = iv.reduce((a, b) => a + b, 0) / iv.length;
  const desv = Math.sqrt(iv.reduce((a, b) => a + (b - media) * (b - media), 0) / iv.length);
  const cps = 1000 / media;
  const mismoPx = ev && clicks.every(k => k.x === clicks[0].x && k.y === clicks[0].y);
  if (cps > 22) { marcarBot('velocidad'); return false; }                           // ningún humano sostiene +22 clics/s
  if (media < 170 && desv < 5) { marcarBot('perfecto'); return false; }             // ritmo demasiado perfecto
  if (mismoPx && media < 200 && desv < 16) { marcarBot('mismo-punto'); return false; }
  return true;
}

// ============================================
// MEDIDORES: FURIA 🔥 y RACHA ⚡
// ============================================
let furia = 0, rachaMs = 0, ultimoGolpe = 0, ultimoLatido = 0, medPrev = Date.now();
function pintarMedidores() {
  const f = Math.min(100, furia), r = Math.min(100, rachaMs / RACHA_OBJ * 100);
  if (!$('furiaBar')) return;
  $('furiaBar').style.width = f + '%'; $('furiaTxt').textContent = Math.floor(f) + '%';
  $('rachaBar').style.width = r + '%'; $('rachaTxt').textContent = Math.floor(r) + '%';
  $('medFuria').classList.toggle('llena', f > 85);
  $('medRacha').classList.toggle('llena', r > 85);
  $('medRacha').classList.toggle('activa', Date.now() - ultimoGolpe < 1500 && r > 0);
}
function medTick() {
  const ahora = Date.now(), dt = Math.min(1, (ahora - medPrev) / 1000); medPrev = ahora;
  const activo = ahora - ultimoGolpe < 1500 && ahora >= bloqueoAnti && !enCooldown();
  if (ahora - ultimoGolpe > 2000) furia = Math.max(0, furia - FURIA_CAIDA * (1 - 0.1 * mina.eq.cinta) * dt);
  if (activo) rachaMs = Math.min(RACHA_OBJ * 0.995, rachaMs + dt * 1000);
  else rachaMs = Math.max(0, rachaMs - dt * 1000 * RACHA_CAIDA);
  pintarMedidores();
  if (activo && ahora - ultimoLatido >= 3000) latido();
}
setInterval(medTick, 200);

async function latido() {
  ultimoLatido = Date.now();
  let r;
  if (API_URL) r = await postAPI({ accion: 'latido', pid: pid });
  else r = rachaMs >= RACHA_OBJ * 0.99 ? { ok: true, racha: 0, pet: { id: 'demo', nombre: 'Pet de prueba', rareza: 'rara' }, token: 'tester', tester: true, cooldownMs: MINA_COOLDOWN_MS, expiraMs: 150000 } : { ok: true, racha: rachaMs };
  if (!r || !r.ok) return;
  if (r.objetivo) RACHA_OBJ = r.objetivo;
  if (typeof r.racha === 'number') rachaMs = Math.min(RACHA_OBJ * 0.995, r.racha);
  if (r.pet) { rachaMs = 0; petHallada(r); }
}

function furiaDesatada() {
  furia = 0;
  toast('🔥 ¡FURIA! ' + FURIA_BLOQUES + ' bloques de golpe');
  romperVarios(FURIA_BLOQUES, 'furia');
}

// ---- Picar ----
function minaGolpe(ev) {
  if (!bloque || enCooldown() || Date.now() < bloqueoAnti) return;
  if (!clicOk(ev)) return;
  ultimoGolpe = Date.now();
  const critP = 0.12 + 0.03 * mina.eq.guantes, crit = Math.random() < critP;
  const dmg = PICOS[mina.pico].dmg * (crit ? 2 : 1);
  bloque.hp -= dmg;
  furia = Math.min(100, furia + FURIA_GOLPE * (crit ? 3 : 1) * (1 + 0.12 * mina.eq.cinta));
  const wrap = $('minaBlockWrap'), rc = wrap.getBoundingClientRect();
  wrap.classList.remove('hit'); void wrap.offsetWidth; wrap.classList.add('hit');
  flotar(crit ? '¡CRÍTICO! -' + (+dmg.toFixed(1)) : '-' + (+dmg.toFixed(1)), crit ? 'crit' : 'dmg', ev);
  const ix = ev && ev.clientX ? (ev.clientX - rc.left) / rc.width * 320 : 160, iy = ev && ev.clientY ? (ev.clientY - rc.top) / rc.height * 320 : 160;
  chispas(crit ? 12 : 6, [bloque.mat.roca, sh(bloque.mat.roca, 30), bloque.mat.ore], 3.2, ix, iy);
  sonGolpe();
  if (navigator.vibrate) navigator.vibrate(crit ? 25 : 8);
  if (furia >= 100) { minaRomper(true); furiaDesatada(); return; }
  if (bloque.hp <= 0) minaRomper(); else { minaDibujar(); pintarHp(); }
}
function minaRomper(sinSiguiente) {
  const m = bloque.mat, v = valorDe(m);
  mina.money += v; mina.rotos++;
  mina.inv[m.id] = (mina.inv[m.id] || 0) + 1;
  chispas(m.val >= MAT_RARO ? 50 : 28, [m.ore, m.roca, '#ffffff', sh(m.ore, 40)], 5.5);
  flotar('+$' + abrev(v), 'gana');
  const raro = m.val >= MAT_RARO;
  sonRoto(raro);
  if (raro) toast('✨ ¡Encontraste ' + m.n + '! +$' + abrev(v));
  guardarMina(); pintarHud(); renderShop(); renderInv();
  intentoPet(m);
  if (!sinSiguiente) minaNuevoBloque();
}
// Rompe varios de golpe (furia, dinamita, TNT). El primero es el bloque que tenés delante.
function romperVarios(n, tipo) {
  let total = 0, mejor = null; const conteo = {};
  for (let i = 0; i < n; i++) {
    const m = (i === 0 && bloque && tipo !== 'furia') ? bloque.mat : elegirMat();
    const v = valorDe(m); total += v; mina.money += v; mina.rotos++;
    mina.inv[m.id] = (mina.inv[m.id] || 0) + 1; conteo[m.n] = (conteo[m.n] || 0) + 1;
    if (!mejor || m.val > mejor.val) mejor = m;
  }
  const cols = [mejor.ore, mejor.roca, '#ffd84d', '#ff7a3a', '#ffffff'];
  chispas(n >= 20 ? 120 : 70, cols, 8);
  setTimeout(() => chispas(n >= 20 ? 90 : 40, cols, 6.5), 140);
  sacudir(n >= 20 ? 800 : 500); sonBoom();
  flotar('+$' + abrev(total), 'gana grande');
  if (n >= 20) confetti('confettiGlobal');
  const top = Object.keys(conteo).sort((a, b) => conteo[b] - conteo[a]).slice(0, 4).map(k => conteo[k] + '× ' + k).join(' · ');
  const rs = $('minaResumen'); rs.innerHTML = '<b>' + (tipo === 'furia' ? '🔥 ¡FURIA!' : tipo === 'tnt' ? '💥 ¡TNT!' : '🧨 ¡BOOM!') + ' ' + n + (n === 1 ? ' bloque' : ' bloques') + '</b><span>+$' + plata(total) + '</span><small>' + top + '</small>';
  rs.classList.remove('hidden'); rs.classList.remove('show'); void rs.offsetWidth; rs.classList.add('show');
  clearTimeout(romperVarios._t); romperVarios._t = setTimeout(() => rs.classList.add('hidden'), 3800);
  guardarMina(); pintarHud(); renderShop(); renderInv();
  intentoPet(mejor);
  if (tipo !== 'furia') minaNuevoBloque(); else minaNuevoBloque();
}
function usarItem(k) {
  if (!mina.items[k] || enCooldown() || Date.now() < bloqueoAnti || !bloque) return;
  mina.items[k]--;
  if (k === 'dinamita') romperVarios(1, 'dinamita');
  else if (k === 'tnt') romperVarios(5, 'tnt');
  else if (k === 'elixir') { furia = Math.min(100, furia + 35); sonidoExito(); toast('🧪 ¡+35 % de furia!'); guardarMina(); renderItems(); if (furia >= 100) { furiaDesatada(); } }
  renderItems();
}

// ---- Pets: la tirada la decide el BACKEND ----
let intentando = false, ultimoIntento = 0;
async function intentoPet(m) {
  if (intentando || enCooldown() || Date.now() - ultimoIntento < MINA_INTENTO_MS) return;
  ultimoIntento = Date.now(); intentando = true;
  const r = API_URL ? await postAPI({ accion: 'intento', pid: pid, mat: m.id, det: mina.det })
    : (Math.random() < 0.03 ? { ok: true, tester: true, pet: { id: 'demo', nombre: 'Pet de prueba', rareza: 'rara' }, token: 'tester', cooldownMs: MINA_COOLDOWN_MS, expiraMs: 150000 } : { ok: true, pet: null });
  intentando = false;
  if (r.error === 'espera') { cdFin = Date.now() + (r.restante || MINA_COOLDOWN_MS); guardarJSON('kitty_mina_cd', cdFin); minaTick(); return; }
  if (r.ok && typeof r.petsRestantes === 'number') { srv.petsRestantes = r.petsRestantes; minaInfoPets(); }
  if (r.ok && r.pet) petHallada(r);
}
function petHallada(r) {
  if (petPend && petPend.exp > Date.now()) return;
  cdFin = Date.now() + (r.cooldownMs || MINA_COOLDOWN_MS);
  guardarJSON('kitty_mina_cd', cdFin);
  petPend = { pet: r.pet, token: r.token, tester: !!r.tester, exp: Date.now() + (r.expiraMs || 150000) };
  guardarJSON('kitty_pet_pend', petPend);
  furia = 0; rachaMs = 0;
  sonidoExito(); confetti('confettiGlobal');
  abrirModalPet(true);
  minaTick();
}

// ---- Ventana de la pet ----
let petEnviando = false, petTimerId = null;
function abrirModalPet(conHuevo) {
  if (!petPend || petPend.exp < Date.now()) { petPend = null; guardarJSON('kitty_pet_pend', null); toast('La pet se escapó 💨'); minaTick(); return; }
  const p = petPend.pet, rz = RAREZA[p.rareza] || RAREZA.comun, test = !!petPend.tester;
  $('petNombre').textContent = p.nombre;
  const rl = $('petRareza'); rl.textContent = rz.n; rl.style.background = rz.c;
  $('petMsg').classList.add('hidden'); $('petNum').value = '';
  $('petImgBox').classList.add('hidden'); $('petImgBox').innerHTML = '';
  $('petNumBox').classList.toggle('hidden', test);
  $('petTesterBox').classList.toggle('hidden', !test);
  $('petBtn').textContent = test ? 'Ver mi pet (prueba) 🧪' : '¡Es mía! 🐾';
  $('petForm').classList.remove('hidden'); $('petCerrar').classList.add('hidden');
  $('petTitulo').textContent = '¡Algo brilla en la mina! ✨';
  const egg = $('petEgg'), info = $('petInfo');
  $('modalPet').classList.remove('hidden');
  if (conHuevo) {
    info.classList.add('hidden'); egg.classList.remove('hidden', 'crack'); void egg.offsetWidth; egg.classList.add('shaking');
    setTimeout(() => { egg.classList.add('crack'); }, 1500);
    setTimeout(() => { egg.classList.add('hidden'); egg.classList.remove('shaking', 'crack'); info.classList.remove('hidden'); if (!test) $('petNum').focus(); }, 2000);
  } else { egg.classList.add('hidden'); info.classList.remove('hidden'); }
  clearInterval(petTimerId);
  petTimerId = setInterval(() => {
    if (!petPend) return clearInterval(petTimerId);
    const s = Math.max(0, Math.ceil((petPend.exp - Date.now()) / 1000));
    $('petTimer').textContent = s > 0 ? 'Tenés ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' para reclamarla' : 'Se escapó 💨';
  }, 500);
}
function cerrarModalPet() { $('modalPet').classList.add('hidden'); clearInterval(petTimerId); petEnviando = false; minaTick(); }
function petError(t) { const m = $('petMsg'); m.textContent = t; m.classList.remove('hidden'); }

async function enviarPet() {
  if (petEnviando || !petPend) return;
  const test = !!petPend.tester;
  let numero = '';
  if (!test) {
    numero = $('petNum').value.trim();
    const dig = numero.replace(/\D/g, '');
    if (dig.length < 6 || dig.length > 16) { petError('Escribí tu número completo 💖'); return; }
  }
  petEnviando = true;
  const btn = $('petBtn'); btn.disabled = true; btn.textContent = 'Enviando...';
  const r = test ? { ok: true, tester: true } : await postAPI({ accion: 'reclamarPet', pid: pid, token: petPend.token, numero: numero });
  btn.disabled = false; petEnviando = false;

  if (r.ok) {
    const p = petPend.pet;
    mina.pets[p.id + (test ? '_t' : '')] = { n: p.nombre, r: p.rareza, img: r.imagen || '', t: test };
    guardarMina(); petPend = null; guardarJSON('kitty_pet_pend', null);
    $('petTitulo').textContent = test ? '🧪 Pet de prueba' : '¡Es tuya! 🎉';
    $('petForm').classList.add('hidden');
    const box = $('petImgBox'); box.innerHTML = '';
    if (r.imagen && /^https?:\/\//i.test(r.imagen)) { const im = document.createElement('img'); im.src = r.imagen; im.alt = p.nombre; box.appendChild(im); }
    else box.innerHTML = '<span>🐾</span>';
    box.classList.remove('hidden'); $('petCerrar').classList.remove('hidden');
    sonidoExito(); confetti('confettiGlobal'); renderPets(); minaTick();
    if (typeof r.petsRestantes === 'number') { srv.petsRestantes = r.petsRestantes; minaInfoPets(); }
  } else if (r.error === 'ocupado') {
    btn.textContent = '¡Es mía! 🐾'; petPend = null; guardarJSON('kitty_pet_pend', null); cerrarModalPet(); toast('Alguien más ya se llevó esa pet 💔');
  } else if (r.error === 'limite') {
    btn.textContent = '¡Es mía! 🐾'; petPend = null; guardarJSON('kitty_pet_pend', null); cerrarModalPet(); toast('Ya tenés tu pet: solo se permite 1 por persona 💖');
  } else if (r.error === 'expirado') {
    btn.textContent = '¡Es mía! 🐾'; petPend = null; guardarJSON('kitty_pet_pend', null); cerrarModalPet(); toast('Se escapó 💨 ¡Seguí picando!');
  } else { btn.textContent = '¡Es mía! 🐾'; petError('No se pudo enviar. Probá de nuevo 💖'); }
}
$('petNum')?.addEventListener('keydown', e => { if (e.key === 'Enter') enviarPet(); });

// ---- Tienda / mochila / pets ----
function pintarHud() {
  $('hudMoney').textContent = abrev(mina.money);
  $('hudPicoE').textContent = PICOS[mina.pico].e;
  $('hudPico').textContent = PICOS[mina.pico].n;
  $('hudDet').textContent = DETECTORES[mina.det].n;
  const wrap = $('minaBlockWrap'); if (wrap) wrap.style.setProperty('--luz', 1 + mina.eq.casco * 0.18);
}
function filaTienda(ico, titulo, desc, precio, extra, fn) {
  const d = document.createElement('div'); d.className = 'up';
  d.innerHTML = '<span class="up-ico">' + ico + '</span><div class="up-txt"><b></b><small></small></div>';
  d.querySelector('b').textContent = titulo; d.querySelector('small').textContent = desc;
  if (fn) {
    const ok = mina.money >= precio, b = document.createElement('button');
    b.className = 'btn ' + (ok ? 'pink' : 'white'); b.disabled = !ok; b.textContent = '💰 ' + abrev(precio) + (extra || '');
    b.onclick = fn; d.appendChild(b);
  }
  return d;
}
function titulo(t) { const h = document.createElement('p'); h.className = 'shop-t'; h.textContent = t; return h; }
function renderShop() {
  const box = $('minaShop'); if (!box) return; box.innerHTML = '';
  box.appendChild(titulo('⛏️ Pico y detector'));
  const sp = PICOS[mina.pico + 1];
  if (sp) {
    const nuevos = MATS.filter(m => m.tier === mina.pico + 1).map(m => m.n).join(', ');
    box.appendChild(filaTienda(sp.e, sp.n, 'Pica ×' + (sp.dmg / PICOS[mina.pico].dmg).toFixed(1).replace('.0', '') + ' más fuerte · desbloquea: ' + nuevos, sp.precio, '', () => comprar('pico')));
  } else box.appendChild(filaTienda('⛏️', PICOS[mina.pico].n, '¡Nivel máximo! 👑', 0, '', null));
  const sd = DETECTORES[mina.det + 1];
  if (sd) box.appendChild(filaTienda('🔍', sd.n, 'Más suerte de pets (+25 %) y más minerales raros', sd.precio, '', () => comprar('det')));
  else box.appendChild(filaTienda('🔍', DETECTORES[mina.det].n, '¡Nivel máximo! 👑', 0, '', null));
  box.appendChild(titulo('🎒 Equipo (permanente)'));
  Object.keys(EQUIPO).forEach(k => {
    const q = EQUIPO[k], lv = mina.eq[k];
    if (lv >= q.precios.length) box.appendChild(filaTienda(q.e, q.n + ' (nv ' + lv + ')', '¡Nivel máximo! 👑', 0, '', null));
    else box.appendChild(filaTienda(q.e, q.n + ' (nv ' + lv + ' → ' + (lv + 1) + ')', q.d, q.precios[lv], '', () => comprar('eq', k)));
  });
  box.appendChild(titulo('🧨 Consumibles'));
  Object.keys(ITEMS).forEach(k => { const q = ITEMS[k]; box.appendChild(filaTienda(q.e, q.n + ' (tenés ' + mina.items[k] + ')', q.d, q.precio, '', () => comprar('item', k))); });
}
function comprar(tipo, k) {
  let precio, nombre;
  if (tipo === 'pico') { const s = PICOS[mina.pico + 1]; if (!s) return; precio = s.precio; nombre = s.n; }
  else if (tipo === 'det') { const s = DETECTORES[mina.det + 1]; if (!s) return; precio = s.precio; nombre = s.n; }
  else if (tipo === 'eq') { precio = EQUIPO[k].precios[mina.eq[k]]; nombre = EQUIPO[k].n; }
  else { precio = ITEMS[k].precio; nombre = ITEMS[k].n; }
  if (mina.money < precio) return;
  mina.money -= precio;
  if (tipo === 'pico') mina.pico++; else if (tipo === 'det') mina.det++; else if (tipo === 'eq') mina.eq[k]++; else mina.items[k]++;
  guardarMina(); sonidoExito(); toast('🛒 ¡Compraste ' + nombre + '!');
  pintarHud(); renderShop(); renderInv(); renderItems();
  if (tipo === 'pico') minaNuevoBloque();
}
function renderItems() {
  const box = $('minaItems'); if (!box) return; box.innerHTML = '';
  Object.keys(ITEMS).forEach(k => {
    const q = ITEMS[k], b = document.createElement('button');
    b.type = 'button'; b.className = 'item-btn'; b.disabled = !mina.items[k]; b.title = q.d;
    b.innerHTML = '<span>' + q.e + '</span><b>' + mina.items[k] + '</b><small>' + q.n + '</small>';
    b.onclick = () => usarItem(k); box.appendChild(b);
  });
}
function renderInv() {
  const b = $('minaInv'); if (!b) return; b.innerHTML = '';
  let desc = 0;
  MATS.forEach(m => {
    const lock = m.tier > mina.pico, d = document.createElement('div');
    if ((mina.inv[m.id] || 0) > 0) desc++;
    d.className = 'inv-item' + (lock ? ' locked' : '');
    d.innerHTML = '<i class="sw" style="--b:' + m.roca + ';--o:' + m.ore + '"></i><b>' + (lock ? '🔒' : abrev(mina.inv[m.id] || 0)) + '</b><small>' + m.n + '</small><small class="v">' + (lock ? PICOS[m.tier].n.replace('Pico de ', '') : '$' + abrev(valorDe(m))) + '</small>';
    b.appendChild(d);
  });
  $('minaInvInfo').textContent = '· descubiertos ' + desc + '/' + MATS.length;
}
function renderPets() {
  const b = $('minaPetsList'); if (!b) return; b.innerHTML = '';
  const ids = Object.keys(mina.pets);
  if (!ids.length) { b.innerHTML = '<p class="small">Todavía no encontraste ninguna pet. ¡Seguí picando! 💖</p>'; return; }
  ids.forEach(id => {
    const p = mina.pets[id], rz = RAREZA[p.r] || RAREZA.comun, d = document.createElement('div');
    d.className = 'mypet'; d.style.setProperty('--rz', rz.c);
    if (p.img && /^https?:\/\//i.test(p.img)) { const im = document.createElement('img'); im.src = p.img; im.alt = p.n; d.appendChild(im); } else { const s = document.createElement('span'); s.textContent = '🐾'; d.appendChild(s); }
    const t = document.createElement('b'); t.textContent = p.n; d.appendChild(t);
    const r = document.createElement('small'); r.textContent = rz.n + (p.t ? ' · 🧪 prueba' : ''); d.appendChild(r);
    b.appendChild(d);
  });
}
function minaInfoPets() {
  const el = $('minaInfoPets'); if (!el) return;
  el.textContent = typeof srv.petsRestantes === 'number' ? '🐾 Pets que todavía nadie encontró: ' + srv.petsRestantes : '';
}

// ---- Relojes: espera de pet, anticlicker y pet pendiente ----
function mmss(ms) { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function minaTick() {
  const cd = $('minaCd'); if (!cd) return;
  const resto = cdFin - Date.now(), act = resto > 0, ab = bloqueoAnti - Date.now() > 0;
  cd.classList.toggle('hidden', !act);
  $('minaAnti').classList.toggle('hidden', !ab);
  $('minaStage').classList.toggle('en-cd', act || ab);
  $('minaHint').classList.toggle('hidden', act || ab);
  if (act) { $('minaCdTxt').textContent = mmss(resto); $('minaCdBar').style.width = Math.min(100, resto / MINA_COOLDOWN_MS * 100) + '%'; }
  if (ab) $('minaAntiTxt').textContent = mmss(bloqueoAnti - Date.now());
  const pb = $('minaPend');
  if (petPend && petPend.exp < Date.now()) { petPend = null; guardarJSON('kitty_pet_pend', null); }
  if (petPend) { pb.textContent = '🐾 ¡Tenés una pet esperando! Tocá para verla (' + mmss(petPend.exp - Date.now()) + ')'; pb.classList.remove('hidden'); }
  else pb.classList.add('hidden');
}
setInterval(minaTick, 500);

function minaEntrar() {
  if (!bloque) minaNuevoBloque();
  pintarHud(); renderShop(); renderInv(); renderPets(); renderItems(); minaInfoPets(); minaTick();
}
(function minaInit() {
  const w = $('minaBlockWrap'); if (!w) return;
  w.addEventListener('pointerdown', e => { e.preventDefault(); minaGolpe(e); });
  w.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); minaGolpe(null); } });
  const dust = $('minaDust');
  for (let i = 0; i < 16; i++) { const s = document.createElement('i'); s.style.cssText = 'left:' + (Math.random() * 100) + '%;--d:' + (6 + Math.random() * 8) + 's;--dl:' + (-Math.random() * 10) + 's;--s:' + (2 + Math.random() * 3) + 'px'; dust.appendChild(s); }
  minaNuevoBloque(); pintarHud(); renderShop(); renderInv(); renderPets(); renderItems(); minaTick();
})();
