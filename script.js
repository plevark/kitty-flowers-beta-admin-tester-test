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
// MINAR  ⛏️  (tipo Minecraft)
// ============================================
// ╔══════════════════════════════════════════╗
// ║  AJUSTES DEL JUEGO (podés cambiar todo)  ║
// ╚══════════════════════════════════════════╝
const MINA_COOLDOWN_MS = 4 * 60 * 1000;   // espera SOLO si te toca una pet (el backend la controla de verdad)
const MINA_INTENTO_MS  = 2300;            // mínimo entre una tirada de pet y otra (anti-trampa)

// Minerales: tier = qué pico se necesita (0 madera, 1 piedra, 2 hierro, 3 diamante, 4 netherita)
// hp = golpes de vida, val = plata que da, w = qué tan común es, base/ore = colores del bloque
const MATS = [
  { id: 'piedra',     n: 'Piedra',     tier: 0, hp: 6,  val: 1,   w: 50,  base: '#8d8d8d', ore: null },
  { id: 'carbon',     n: 'Carbón',     tier: 0, hp: 8,  val: 3,   w: 24,  base: '#8d8d8d', ore: '#262626' },
  { id: 'cobre',      n: 'Cobre',      tier: 1, hp: 10, val: 8,   w: 16,  base: '#8d8d8d', ore: '#e0804e' },
  { id: 'hierro',     n: 'Hierro',     tier: 1, hp: 12, val: 15,  w: 14,  base: '#8d8d8d', ore: '#e9cdb5' },
  { id: 'oro',        n: 'Oro',        tier: 2, hp: 14, val: 40,  w: 8,   base: '#8d8d8d', ore: '#ffd84d' },
  { id: 'redstone',   n: 'Redstone',   tier: 2, hp: 12, val: 30,  w: 9,   base: '#8d8d8d', ore: '#e23a3a' },
  { id: 'lapislazuli',n: 'Lapislázuli',tier: 2, hp: 14, val: 45,  w: 7,   base: '#8d8d8d', ore: '#3566e0' },
  { id: 'diamante',   n: 'Diamante',   tier: 2, hp: 16, val: 120, w: 3,   base: '#8d8d8d', ore: '#5ef0f0' },
  { id: 'esmeralda',  n: 'Esmeralda',  tier: 3, hp: 22, val: 260, w: 2.2, base: '#8d8d8d', ore: '#2fd16a' },
  { id: 'netherita',  n: 'Netherita',  tier: 4, hp: 40, val: 900, w: 1,   base: '#6e4444', ore: '#4a2f2a' }
];

const PICOS = [
  { n: 'Pico de madera',    e: '🪵', dmg: 1,  precio: 0 },
  { n: 'Pico de piedra',    e: '🪨', dmg: 2,  precio: 150 },
  { n: 'Pico de hierro',    e: '⚙️', dmg: 4,  precio: 900 },
  { n: 'Pico de diamante',  e: '💎', dmg: 7,  precio: 5000 },
  { n: 'Pico de netherita', e: '🔥', dmg: 12, precio: 25000 }
];
const DETECTORES = [
  { n: 'Sin detector',          precio: 0 },
  { n: 'Detector básico',       precio: 300 },
  { n: 'Detector de hierro',    precio: 1200 },
  { n: 'Detector de oro',       precio: 4000 },
  { n: 'Detector de diamante',  precio: 12000 },
  { n: 'Detector de netherita', precio: 40000 }
];
const RAREZA = {
  comun:      { n: 'Común',      c: '#8e9aa6' },
  rara:       { n: 'Rara',       c: '#3b9cff' },
  epica:      { n: 'Épica',      c: '#b45cff' },
  legendaria: { n: 'Legendaria', c: '#ffb400' }
};

// ---- Estado guardado en este dispositivo ----
let mina = Object.assign({ money: 0, pico: 0, det: 0, inv: {}, rotos: 0, pets: {} }, cargarJSON('kitty_mina', {}));
let cdFin = Number(cargarJSON('kitty_mina_cd', 0)) || 0;
let petPend = cargarJSON('kitty_pet_pend', null);
if (petPend && petPend.exp < Date.now()) { petPend = null; guardarJSON('kitty_pet_pend', null); }

let pid = '';
try { pid = localStorage.getItem('kitty_pid') || ''; } catch (e) {}
if (!/^[A-Za-z0-9_-]{8,48}$/.test(pid)) {
  pid = 'k' + Array.from({ length: 22 }, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]).join('');
  try { localStorage.setItem('kitty_pid', pid); } catch (e) {}
}

function guardarMina() { guardarJSON('kitty_mina', mina); }
function plata(n) { return Number(n).toLocaleString('es-PY'); }
function enCooldown() { return Date.now() < cdFin; }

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

// ---- El bloque actual ----
let bloque = null;
function minaNuevoBloque() {
  const pool = MATS.filter(m => m.tier <= mina.pico).map(m => {
    let w = m.w;
    if (m.tier < mina.pico - 1) w *= 0.35;             // lo básico se vuelve menos común al mejorar el pico
    if (m.val >= 30) w *= 1 + 0.3 * mina.det;          // el detector sube los minerales raros
    return { m: m, w: w };
  });
  let tot = pool.reduce((a, p) => a + p.w, 0), r = Math.random() * tot, mat = pool[0].m;
  for (const p of pool) { r -= p.w; if (r <= 0) { mat = p.m; break; } }
  const seed = (Math.random() * 1e9) | 0;
  const rr = rng(seed + 77), grietas = [];
  for (let i = 0; i < 10; i++) {
    let x = 70 + rr() * 84, y = 70 + rr() * 84; const pts = [[x, y]];
    for (let k = 0; k < 4; k++) { x += rr() * 56 - 28; y += rr() * 56 - 28; pts.push([x, y]); }
    grietas.push(pts);
  }
  bloque = { mat: mat, hp: mat.hp, max: mat.hp, seed: seed, grietas: grietas };
  const wrap = $('minaBlockWrap');
  if (wrap) {
    wrap.style.setProperty('--glow', mat.ore || '#ffffff');
    wrap.classList.toggle('raro', mat.val >= 30);
    wrap.classList.remove('nuevo'); void wrap.offsetWidth; wrap.classList.add('nuevo');
  }
  minaDibujar(); pintarHp();
  const nm = $('minaName'); if (nm) nm.textContent = mat.n;
}

function minaDibujar() {
  const cv = $('minaCv'); if (!cv || !bloque) return;
  const c = cv.getContext('2d'), G = 16, S = 14, m = bloque.mat, r = rng(bloque.seed);
  c.clearRect(0, 0, 224, 224);
  const base = hexRgb(m.base);
  for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
    const j = (r() * 34 - 17) | 0;
    c.fillStyle = 'rgb(' + cl(base[0] + j) + ',' + cl(base[1] + j) + ',' + cl(base[2] + j) + ')';
    c.fillRect(x * S, y * S, S, S);
  }
  // manchas oscuras de piedra
  c.fillStyle = 'rgba(0,0,0,.13)';
  for (let k = 0; k < 9; k++) c.fillRect(((r() * 15) | 0) * S, ((r() * 15) | 0) * S, S * (1 + (r() * 2 | 0)), S);
  if (m.ore) {
    const o = hexRgb(m.ore);
    for (let k = 0; k < 7; k++) {
      const cx = 1 + (r() * 12 | 0), cy = 1 + (r() * 12 | 0);
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(d => {
        if (r() < 0.3) return;
        const j = (r() * 40 - 20) | 0;
        c.fillStyle = 'rgb(' + cl(o[0] + j) + ',' + cl(o[1] + j) + ',' + cl(o[2] + j) + ')';
        c.fillRect((cx + d[0]) * S, (cy + d[1]) * S, S, S);
        c.fillStyle = 'rgba(255,255,255,.35)';
        c.fillRect((cx + d[0]) * S + 2, (cy + d[1]) * S + 2, 4, 4);
      });
    }
  }
  // bordes con relieve
  c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(0, 0, 224, 6); c.fillRect(0, 0, 6, 224);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 218, 224, 6); c.fillRect(218, 0, 6, 224);
  // grietas según el daño
  const etapa = Math.min(5, Math.floor((1 - bloque.hp / bloque.max) * 6));
  c.strokeStyle = 'rgba(15,8,12,.8)'; c.lineWidth = 4; c.lineCap = 'square'; c.lineJoin = 'miter';
  for (let i = 0; i < etapa * 2; i++) {
    const p = bloque.grietas[i]; c.beginPath(); c.moveTo(p[0][0], p[0][1]);
    for (let k = 1; k < p.length; k++) c.lineTo(p[k][0], p[k][1]);
    c.stroke();
  }
}
function pintarHp() {
  const el = $('minaHp'); if (!el || !bloque) return;
  const p = Math.max(0, bloque.hp / bloque.max);
  el.style.width = (p * 100) + '%';
  el.style.background = p > .5 ? '#4cd06d' : p > .25 ? '#ffd84d' : '#ff5a6e';
}

// ---- Partículas ----
let partic = [], fxOn = false;
function chispas(n, colores, vel) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = (0.4 + Math.random()) * (vel || 4);
    partic.push({ x: 112, y: 112, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, l: 24 + Math.random() * 18, s: 4 + Math.random() * 6, c: colores[i % colores.length] });
  }
  if (!fxOn) { fxOn = true; requestAnimationFrame(fxLoop); }
}
function fxLoop() {
  const fx = $('minaFx'); if (!fx) { fxOn = false; return; }
  const c = fx.getContext('2d');
  c.clearRect(0, 0, 224, 224);
  partic = partic.filter(p => p.l > 0);
  partic.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.l--;
    c.globalAlpha = Math.min(1, p.l / 14); c.fillStyle = p.c; c.fillRect(p.x, p.y, p.s, p.s);
  });
  c.globalAlpha = 1;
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

// ---- Sonidos ----
function sonGolpe() {
  try {
    const ctx = getAudio(); if (!ctx) return;
    const t = ctx.currentTime, len = Math.floor(ctx.sampleRate * 0.08);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const s = ctx.createBufferSource(); s.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700 + Math.random() * 600;
    const g = ctx.createGain(); g.gain.value = 0.55;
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
      g.gain.exponentialRampToValueAtTime(raro ? 0.28 : 0.14, t + i * 0.07 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.07 + 0.25);
      o.connect(g); g.connect(ctx.destination); o.start(t + i * 0.07); o.stop(t + i * 0.07 + 0.3);
    });
  } catch (e) {}
}

// ---- Picar ----
function minaGolpe(ev) {
  if (!bloque || enCooldown()) return;
  const crit = Math.random() < 0.12;
  const dmg = PICOS[mina.pico].dmg * (crit ? 2 : 1);
  bloque.hp -= dmg;
  const wrap = $('minaBlockWrap');
  wrap.classList.remove('hit'); void wrap.offsetWidth; wrap.classList.add('hit');
  flotar(crit ? '¡CRÍTICO -' + dmg + '!' : '-' + dmg, crit ? 'crit' : 'dmg', ev);
  chispas(crit ? 10 : 5, [bloque.mat.ore || '#bdbdbd', '#9a9a9a', '#ffffff'], 3);
  sonGolpe();
  if (navigator.vibrate) navigator.vibrate(crit ? 25 : 10);
  if (bloque.hp <= 0) minaRomper(); else { minaDibujar(); pintarHp(); }
}

function minaRomper() {
  const m = bloque.mat;
  mina.money += m.val; mina.rotos++;
  mina.inv[m.id] = (mina.inv[m.id] || 0) + 1;
  chispas(m.val >= 30 ? 46 : 26, [m.ore || '#a8a8a8', '#8d8d8d', '#ffffff', m.ore || '#d0d0d0'], 5.5);
  flotar('+$' + plata(m.val), 'gana');
  const raro = m.val >= 30;
  sonRoto(raro);
  if (raro) toast('✨ ¡Encontraste ' + m.n + '! +$' + plata(m.val));
  guardarMina(); pintarHud(); renderShop(); renderInv();
  intentoPet(m);
  minaNuevoBloque();
}

// ---- Pets: la tirada la decide el BACKEND ----
let intentando = false, ultimoIntento = 0;
function localIntento() {                       // solo si no hay API_URL (modo prueba)
  if (Math.random() > 0.04) return { ok: true, pet: null };
  return { ok: true, pet: { id: 'demo', nombre: 'Pet de prueba', rareza: 'rara' }, token: 'demo', cooldownMs: MINA_COOLDOWN_MS, expiraMs: 150000 };
}
async function intentoPet(m) {
  if (intentando || enCooldown() || Date.now() - ultimoIntento < MINA_INTENTO_MS) return;
  ultimoIntento = Date.now(); intentando = true;
  const r = API_URL ? await postAPI({ accion: 'intento', pid: pid, mat: m.id, det: mina.det }) : localIntento();
  intentando = false;
  if (r.error === 'espera') { cdFin = Date.now() + (r.restante || MINA_COOLDOWN_MS); guardarJSON('kitty_mina_cd', cdFin); minaTick(); return; }
  if (r.ok && typeof r.petsRestantes === 'number') { srv.petsRestantes = r.petsRestantes; minaInfoPets(); }
  if (r.ok && r.pet) petHallada(r);
}
function petHallada(r) {
  cdFin = Date.now() + (r.cooldownMs || MINA_COOLDOWN_MS);
  guardarJSON('kitty_mina_cd', cdFin);
  petPend = { pet: r.pet, token: r.token, exp: Date.now() + (r.expiraMs || 150000) };
  guardarJSON('kitty_pet_pend', petPend);
  sonidoExito(); confetti('confettiGlobal');
  abrirModalPet(true);
  minaTick();
}

// ---- Ventana de la pet ----
let petEnviando = false, petTimerId = null;
function abrirModalPet(conHuevo) {
  if (!petPend || petPend.exp < Date.now()) { petPend = null; guardarJSON('kitty_pet_pend', null); toast('La pet se escapó 💨'); minaTick(); return; }
  const p = petPend.pet, rz = RAREZA[p.rareza] || RAREZA.comun;
  $('petNombre').textContent = p.nombre;
  const rl = $('petRareza'); rl.textContent = rz.n; rl.style.background = rz.c;
  $('petMsg').classList.add('hidden'); $('petNum').value = '';
  $('petImgBox').classList.add('hidden'); $('petImgBox').innerHTML = '';
  $('petForm').classList.remove('hidden'); $('petCerrar').classList.add('hidden');
  $('petTitulo').textContent = '¡Algo brilla en la mina! ✨';
  const egg = $('petEgg'), info = $('petInfo');
  $('modalPet').classList.remove('hidden');
  if (conHuevo) {
    info.classList.add('hidden'); egg.classList.remove('hidden', 'crack'); void egg.offsetWidth; egg.classList.add('shaking');
    setTimeout(() => { egg.classList.add('crack'); }, 1500);
    setTimeout(() => { egg.classList.add('hidden'); egg.classList.remove('shaking', 'crack'); info.classList.remove('hidden'); $('petNum').focus(); }, 2000);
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
  const numero = $('petNum').value.trim(), dig = numero.replace(/\D/g, '');
  if (dig.length < 6 || dig.length > 16) { petError('Escribí tu número completo 💖'); return; }
  petEnviando = true;
  const btn = $('petBtn'); btn.disabled = true; btn.textContent = 'Enviando...';
  const r = API_URL ? await postAPI({ accion: 'reclamarPet', pid: pid, token: petPend.token, numero: numero }) : { ok: true, local: true };
  btn.disabled = false; btn.textContent = '¡Es mía! 🐾'; petEnviando = false;

  if (r.ok) {
    const p = petPend.pet;
    mina.pets[p.id] = { n: p.nombre, r: p.rareza, img: r.imagen || '' };
    guardarMina(); petPend = null; guardarJSON('kitty_pet_pend', null);
    $('petTitulo').textContent = '¡Es tuya! 🎉';
    $('petForm').classList.add('hidden');
    const box = $('petImgBox'); box.innerHTML = '';
    if (r.imagen && /^https?:\/\//i.test(r.imagen)) { const im = document.createElement('img'); im.src = r.imagen; im.alt = p.nombre; box.appendChild(im); }
    else box.innerHTML = '<span>🐾</span>';
    box.classList.remove('hidden'); $('petCerrar').classList.remove('hidden');
    sonidoExito(); confetti('confettiGlobal'); renderPets(); minaTick();
    if (typeof r.petsRestantes === 'number') { srv.petsRestantes = r.petsRestantes; minaInfoPets(); }
  } else if (r.error === 'ocupado') {
    petPend = null; guardarJSON('kitty_pet_pend', null); cerrarModalPet(); toast('Alguien más ya se llevó esa pet 💔');
  } else if (r.error === 'limite') {
    petPend = null; guardarJSON('kitty_pet_pend', null); cerrarModalPet(); toast('Ya tenés tu pet: solo se permite 1 por persona 💖');
  } else if (r.error === 'expirado') {
    petPend = null; guardarJSON('kitty_pet_pend', null); cerrarModalPet(); toast('Se escapó 💨 ¡Seguí picando!');
  } else petError('No se pudo enviar. Probá de nuevo 💖');
}
$('petNum')?.addEventListener('keydown', e => { if (e.key === 'Enter') enviarPet(); });

// ---- Tienda / mochila / pets ----
function pintarHud() {
  $('hudMoney').textContent = plata(mina.money);
  $('hudPicoE').textContent = PICOS[mina.pico].e;
  $('hudPico').textContent = PICOS[mina.pico].n;
  $('hudDet').textContent = DETECTORES[mina.det].n;
}
function tarjetaMejora(tipo) {
  const lista = tipo === 'pico' ? PICOS : DETECTORES, act = mina[tipo], sig = lista[act + 1];
  const d = document.createElement('div'); d.className = 'up';
  if (!sig) { d.innerHTML = '<span class="up-ico">' + (tipo === 'pico' ? '⛏️' : '🔍') + '</span><div class="up-txt"><b>' + lista[act].n + '</b><small>¡Nivel máximo! 👑</small></div>'; return d; }
  let desc;
  if (tipo === 'pico') {
    const nuevos = MATS.filter(m => m.tier === act + 1).map(m => m.n).join(', ');
    desc = 'Pica ×' + (sig.dmg / PICOS[act].dmg).toFixed(1).replace('.0', '') + ' más rápido · desbloquea: ' + nuevos;
  } else desc = 'Más suerte de pets (+35%) y más minerales raros';
  const ok = mina.money >= sig.precio;
  d.innerHTML = '<span class="up-ico">' + (tipo === 'pico' ? sig.e : '🔍') + '</span><div class="up-txt"><b>' + sig.n + '</b><small>' + desc + '</small></div>';
  const b = document.createElement('button');
  b.className = 'btn ' + (ok ? 'pink' : 'white'); b.disabled = !ok; b.textContent = '💰 ' + plata(sig.precio);
  b.onclick = () => comprarMejora(tipo);
  d.appendChild(b);
  return d;
}
function comprarMejora(tipo) {
  const lista = tipo === 'pico' ? PICOS : DETECTORES, sig = lista[mina[tipo] + 1];
  if (!sig || mina.money < sig.precio) return;
  mina.money -= sig.precio; mina[tipo]++;
  guardarMina(); sonidoExito(); confetti('confettiGlobal');
  toast('🛒 ¡Compraste ' + sig.n + '!');
  pintarHud(); renderShop(); renderInv();
  if (tipo === 'pico') minaNuevoBloque();
}
function renderShop() { const b = $('minaShop'); if (!b) return; b.innerHTML = ''; b.appendChild(tarjetaMejora('pico')); b.appendChild(tarjetaMejora('det')); }
function renderInv() {
  const b = $('minaInv'); if (!b) return; b.innerHTML = '';
  MATS.forEach(m => {
    const lock = m.tier > mina.pico, d = document.createElement('div');
    d.className = 'inv-item' + (lock ? ' locked' : '');
    d.innerHTML = '<i class="sw" style="--b:' + m.base + ';--o:' + (m.ore || m.base) + '"></i><b>' + (lock ? '🔒' : (mina.inv[m.id] || 0)) + '</b><small>' + m.n + '</small><small class="v">' + (lock ? PICOS[m.tier].n.replace('Pico de ', '') : '$' + plata(m.val)) + '</small>';
    b.appendChild(d);
  });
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
    const r = document.createElement('small'); r.textContent = rz.n; d.appendChild(r);
    b.appendChild(d);
  });
}
function minaInfoPets() {
  const el = $('minaInfoPets'); if (!el) return;
  el.textContent = typeof srv.petsRestantes === 'number' ? '🐾 Pets que todavía nadie encontró: ' + srv.petsRestantes : '';
}

// ---- Reloj de espera + aviso de pet pendiente ----
function minaTick() {
  const cd = $('minaCd'); if (!cd) return;
  const resto = cdFin - Date.now(), act = resto > 0;
  cd.classList.toggle('hidden', !act);
  $('minaStage').classList.toggle('en-cd', act);
  $('minaHint').classList.toggle('hidden', act);
  if (act) {
    const s = Math.ceil(resto / 1000);
    $('minaCdTxt').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    $('minaCdBar').style.width = Math.min(100, resto / MINA_COOLDOWN_MS * 100) + '%';
  }
  const pb = $('minaPend');
  if (petPend && petPend.exp < Date.now()) { petPend = null; guardarJSON('kitty_pet_pend', null); }
  if (petPend) {
    const s = Math.max(0, Math.ceil((petPend.exp - Date.now()) / 1000));
    pb.textContent = '🐾 ¡Tenés una pet esperando! Tocá para reclamarla (' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ')';
    pb.classList.remove('hidden');
  } else pb.classList.add('hidden');
}
setInterval(minaTick, 500);

function minaEntrar() {
  if (!bloque) minaNuevoBloque();
  pintarHud(); renderShop(); renderInv(); renderPets(); minaInfoPets(); minaTick();
}
(function minaInit() {
  const w = $('minaBlockWrap'); if (!w) return;
  w.addEventListener('pointerdown', e => { e.preventDefault(); minaGolpe(e); });
  w.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); minaGolpe(null); } });
  minaNuevoBloque(); pintarHud(); renderShop(); renderInv(); renderPets(); minaTick();
})();
