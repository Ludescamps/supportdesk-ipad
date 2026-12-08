/* SupportDesk iPad — appli web autonome.
   Toutes les données restent sur la tablette, chiffrées (AES-GCM 256) avec une clé
   dérivée du mot de passe (PBKDF2-SHA-256). Aucune donnée n'est envoyée sur le réseau. */
'use strict';
{
const VERSION = '1.0.0';
const DB_NAME = 'supportdesk-ipad';
const ITERATIONS = 600000;
const CHECK_TEXT = 'supportdesk-ipad:ok';
const MAX_FILE = 300 * 1024 * 1024;

const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enc = new TextEncoder(), dec = new TextDecoder();
const uid = () => [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Petits outils ---------- */
function b64(bytes) {
  const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = '';
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(s);
}
function unb64(text) {
  const s = atob(text), u = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return u;
}
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayStr = () => ymd(new Date());
const parseYmd = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const fmtDate = s => s ? parseYmd(s).toLocaleDateString('fr-CH', { weekday: 'short', day: 'numeric', month: 'short' }) : '';
const fmtStamp = t => new Date(t).toLocaleString('fr-CH', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const fmtSize = n => n >= 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' Mo' : Math.max(1, Math.round(n / 1024)) + ' Ko';
function ago(t) {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return "à l'instant";
  if (m < 60) return `il y a ${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `il y a ${h} h`;
  const d = Math.round(h / 24);
  return d < 30 ? `il y a ${d} j` : new Date(t).toLocaleDateString('fr-CH', { day: 'numeric', month: 'short', year: 'numeric' });
}
function toast(text, ms = 2600) {
  const t = $('#toast');
  t.textContent = text; t.hidden = false;
  clearTimeout(toast.timer); toast.timer = setTimeout(() => { t.hidden = true; }, ms);
}

/* ---------- Icônes ---------- */
const PATHS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  note: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',
  doc: '<path d="M4 5a2 2 0 0 1 2-2h5l2 3h5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 0 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6H3z"/><path d="M14 6v12"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  key: '<circle cx="8" cy="14" r="4"/><path d="m11 11 9-9M17 5l3 3M15 7l2 2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15.1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1A2 2 0 1 1 7 5.3l.1.1A1.7 1.7 0 0 0 10 4.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
  share: '<path d="M12 3v13M7 8l5-5 5 5M5 13v7h14v-7"/>',
  open: '<path d="M14 4h6v6M20 4l-9 9M19 14v6H4V5h6"/>',
  stop: '<rect x="7" y="7" width="10" height="10" rx="2"/>',
  chevL: '<path d="m15 5-7 7 7 7"/>', chevR: '<path d="m9 5 7 7-7 7"/>'
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n] || ''}</svg>`;

/* ---------- Base locale (IndexedDB) ---------- */
let idb = null;
const req = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const done = t => new Promise((res, rej) => { t.oncomplete = () => res(); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('Écriture annulée')); });
function openDB() {
  return new Promise((res, rej) => {
    let r;
    try { r = indexedDB.open(DB_NAME, 1); } catch (e) { rej(e); return; }
    r.onupgradeneeded = () => { for (const n of ['meta', 'items', 'blobs']) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n, { keyPath: 'id' }); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
    r.onblocked = () => rej(new Error('Base bloquée par un autre onglet'));
  });
}
const dbGet = (store, id) => req(idb.transaction(store).objectStore(store).get(id));
const dbAll = store => req(idb.transaction(store).objectStore(store).getAll());
function dbPut(store, values) {
  const t = idb.transaction(store, 'readwrite'), s = t.objectStore(store);
  for (const v of [].concat(values)) s.put(v);
  return done(t);
}
function dbDel(store, ids) {
  const t = idb.transaction(store, 'readwrite'), s = t.objectStore(store);
  for (const id of [].concat(ids)) s.delete(id);
  return done(t);
}

/* ---------- Chiffrement ---------- */
async function deriveKey(password, salt, iterations) {
  const base = await crypto.subtle.importKey('raw', enc.encode(password.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function seal(k, bytes, label) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(label) }, k, bytes);
  return { iv, ct };
}
const open_ = (k, rec, label) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: rec.iv, additionalData: enc.encode(label) }, k, rec.ct);
async function sealItem(k, item) { const r = await seal(k, enc.encode(JSON.stringify(item)), 'items:' + item.id); return { id: item.id, iv: r.iv, ct: r.ct }; }
async function openItem(k, rec) { return JSON.parse(dec.decode(await open_(k, rec, 'items:' + rec.id))); }
async function sealBlob(k, id, bytes) { const r = await seal(k, bytes, 'blobs:' + id); return { id, iv: r.iv, ct: r.ct }; }
const openBlob = (k, rec) => open_(k, rec, 'blobs:' + rec.id);
async function checkKey(k, meta) {
  try { return dec.decode(await open_(k, meta.check, 'check')) === CHECK_TEXT; } catch { return false; }
}

/* ---------- État ---------- */
let key = null, meta = null;
const items = new Map();
const urls = new Set();
let prefs = { lockMinutes: 5 };
const ui = { view: 'home', tag: '', query: '', status: 'actifs', docFilter: 'tous', month: null, day: todayStr() };
let lastActive = Date.now(), hiddenAt = 0, recording = null, failures = 0;

const KINDS = {
  note: { label: 'Note', plural: 'Notes', icon: 'note' },
  doc: { label: 'Document', plural: 'Documents', icon: 'doc' },
  audio: { label: 'Mémo vocal', plural: 'Mémos vocaux', icon: 'mic' },
  link: { label: 'Lien', plural: 'Liens', icon: 'link' },
  event: { label: 'Rendez-vous', plural: 'Agenda', icon: 'cal' },
  ticket: { label: 'Ticket', plural: 'Tickets', icon: 'ticket' }
};
const VIEWS = [
  { id: 'home', label: 'Accueil', icon: 'home' },
  { id: 'pinned', label: 'Épinglés', icon: 'star' },
  { sep: true },
  { id: 'note', label: 'Notes', icon: 'note' },
  { id: 'doc', label: 'Documents', icon: 'doc' },
  { id: 'audio', label: 'Mémos vocaux', icon: 'mic' },
  { id: 'link', label: 'Liens', icon: 'link' },
  { id: 'event', label: 'Agenda', icon: 'cal' },
  { id: 'ticket', label: 'Tickets', icon: 'ticket' },
  { id: 'tags', label: 'Étiquettes', icon: 'tag' },
  { sep: true },
  { id: 'enigma', label: 'Enigma', icon: 'key' },
  { id: 'settings', label: 'Réglages', icon: 'gear' }
];
const STATUSES = { ouvert: 'Ouvert', encours: 'En cours', attente: 'En attente', resolu: 'Résolu' };
const PRIORITIES = { basse: 'Basse', normale: 'Normale', haute: 'Haute', urgente: 'Urgente' };
const PRIO_ORDER = { urgente: 0, haute: 1, normale: 2, basse: 3 };

/* ---------- Démarrage, création et déverrouillage ---------- */
async function start() {
  if (!window.crypto?.subtle || !window.indexedDB) {
    gate('Navigateur incompatible', 'Cette appli a besoin de Safari récent (iPadOS 15 ou plus) et d’une page sécurisée (https).', null);
    return;
  }
  try { idb = await openDB(); } catch (e) {
    gate('Stockage indisponible', 'Safari refuse le stockage local (navigation privée ?). Ouvrez l’appli normalement.', null);
    return;
  }
  try { const p = await dbGet('meta', 'prefs'); if (p) prefs = { ...prefs, ...p.value }; } catch { /* valeurs par défaut */ }
  meta = await dbGet('meta', 'vault');
  showGate();
  registerWorker();
}

function gate(title, lead, mode) {
  $('#gate').hidden = false; $('#app').hidden = true;
  $('#gateTitle').textContent = title;
  $('#gateLead').textContent = lead;
  const form = $('#gateForm');
  form.hidden = !mode; form.dataset.mode = mode || '';
  $('#gateConfirmRow').hidden = $('#gateAckRow').hidden = mode !== 'setup';
  $('#gateConfirm').required = $('#gateAck').required = mode === 'setup';
  $('#gatePass').autocomplete = mode === 'setup' ? 'new-password' : 'current-password';
  $('#gateSubmit').textContent = mode === 'setup' ? 'Créer mon espace chiffré' : 'Déverrouiller';
  $('#gateExtra').hidden = mode !== 'setup';
  $('#gateError').hidden = true;
  $('#gatePass').value = $('#gateConfirm').value = '';
  $('#gateNote').textContent = mode === 'setup'
    ? 'Vos données restent sur cet iPad, chiffrées. Rien n’est envoyé sur Internet.'
    : mode ? 'Verrouillage automatique après ' + prefs.lockMinutes + ' min sans activité.' : '';
  if (mode) setTimeout(() => $('#gatePass').focus(), 60);
}
const showGate = () => meta
  ? gate('SupportDesk', 'Entrez votre mot de passe pour ouvrir vos données.', 'unlock')
  : gate('Bienvenue', 'Choisissez un mot de passe d’au moins 10 caractères. Il chiffre tout ce que vous enregistrez ici.', 'setup');

function gateError(text) { const e = $('#gateError'); e.textContent = text; e.hidden = false; }

$('#gateForm').addEventListener('submit', async ev => {
  ev.preventDefault();
  const mode = ev.currentTarget.dataset.mode, pass = $('#gatePass').value, btn = $('#gateSubmit');
  if (pass.length < 10) return gateError('Le mot de passe doit faire au moins 10 caractères.');
  btn.disabled = true;
  try {
    if (mode === 'setup') {
      if (pass !== $('#gateConfirm').value) return gateError('Les deux mots de passe ne sont pas identiques.');
      if (!$('#gateAck').checked) return gateError('Cochez la case pour confirmer que vous avez compris.');
      btn.textContent = 'Création…';
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const k = await deriveKey(pass, salt, ITERATIONS);
      const c = await seal(k, enc.encode(CHECK_TEXT), 'check');
      meta = { id: 'vault', v: 1, salt, iterations: ITERATIONS, check: c, created: Date.now() };
      await dbPut('meta', meta);
      key = k;
      try { await navigator.storage?.persist?.(); } catch { /* facultatif */ }
      await enter();
      toast('Espace créé. Pensez à faire une sauvegarde de temps en temps (Réglages).', 4200);
    } else {
      if (failures > 2) { btn.textContent = 'Patientez…'; await sleep(Math.min(30, 2 ** (failures - 2)) * 1000); }
      btn.textContent = 'Vérification…';
      const k = await deriveKey(pass, meta.salt, meta.iterations);
      if (!(await checkKey(k, meta))) { failures++; return gateError('Mot de passe incorrect.'); }
      failures = 0; key = k;
      await enter();
    }
  } catch (e) {
    console.error(e); gateError('Une erreur est survenue : ' + (e?.message || e));
  } finally {
    btn.disabled = false;
    if (!$('#gateForm').hidden) btn.textContent = $('#gateForm').dataset.mode === 'setup' ? 'Créer mon espace chiffré' : 'Déverrouiller';
  }
});

async function enter() {
  items.clear();
  const bad = [];
  for (const rec of await dbAll('items')) {
    try { const it = await openItem(key, rec); items.set(it.id, it); } catch { bad.push(rec.id); }
  }
  $('#gatePass').value = $('#gateConfirm').value = '';
  $('#gate').hidden = true; $('#app').hidden = false;
  lastActive = Date.now();
  renderNav(); render();
  if (bad.length) toast(`${bad.length} élément(s) illisible(s) ont été ignorés.`, 5000);
}

function lock() {
  if (!key) return;
  if (recording) stopRecording(true);
  key = null; items.clear();
  for (const u of urls) URL.revokeObjectURL(u);
  urls.clear();
  closeDialog();
  $('#main').innerHTML = ''; $('#search').value = ''; ui.query = '';
  closeMenu();
  showGate();
}
setInterval(() => { if (key && !recording && Date.now() - lastActive > prefs.lockMinutes * 60000) lock(); }, 10000);
for (const e of ['pointerdown', 'keydown', 'touchstart', 'wheel']) addEventListener(e, () => { lastActive = Date.now(); }, { passive: true, capture: true });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hiddenAt = Date.now();
  else if (key && !recording && Date.now() - hiddenAt > Math.min(prefs.lockMinutes, 2) * 60000) lock();
});

/* ---------- Enregistrement des éléments ---------- */
async function saveItem(item) {
  const now = Date.now();
  item.updated = now; item.created = item.created || now;
  await dbPut('items', await sealItem(key, item));
  items.set(item.id, item);
}
async function removeItem(item) {
  await dbDel('items', item.id);
  if (item.fileId) await dbDel('blobs', item.fileId);
  items.delete(item.id);
}
async function storeFile(file) {
  if (file.size > MAX_FILE) throw new Error(`« ${file.name} » dépasse ${fmtSize(MAX_FILE)}.`);
  const id = uid();
  await dbPut('blobs', await sealBlob(key, id, await file.arrayBuffer()));
  return id;
}
async function fileUrl(item) {
  const rec = await dbGet('blobs', item.fileId);
  if (!rec) throw new Error('Fichier introuvable.');
  const url = URL.createObjectURL(new Blob([await openBlob(key, rec)], { type: item.mime || 'application/octet-stream' }));
  urls.add(url);
  return url;
}
async function thumbnail(file) {
  try {
    const bmp = await createImageBitmap(file);
    const s = Math.min(1, 360 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * s)); c.height = Math.max(1, Math.round(bmp.height * s));
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    bmp.close?.();
    return c.toDataURL('image/jpeg', 0.72);
  } catch { return ''; }
}
const cleanTags = text => {
  const out = [];
  for (const raw of String(text || '').split(/[,;\n]/)) {
    const t = raw.trim().replace(/^#/, '').slice(0, 40);
    if (t && !out.some(o => o.toLowerCase() === t.toLowerCase())) out.push(t);
  }
  return out.slice(0, 20);
};
const nextTicketRef = () => {
  let max = 0;
  for (const it of items.values()) if (it.kind === 'ticket') max = Math.max(max, Number(String(it.ref || '').replace(/\D/g, '')) || 0);
  return 'T-' + String(max + 1).padStart(4, '0');
};
async function togglePin(id) {
  const it = items.get(id); if (!it) return;
  it.pinned = !it.pinned;
  await saveItem(it);
  toast(it.pinned ? 'Épinglé' : 'Retiré des épinglés');
  render(); renderNav();
}

/* ---------- Navigation ---------- */
const countOf = id => {
  if (id === 'pinned') return [...items.values()].filter(i => i.pinned).length;
  if (KINDS[id]) {
    if (id === 'ticket') return [...items.values()].filter(i => i.kind === 'ticket' && i.status !== 'resolu').length;
    if (id === 'event') return [...items.values()].filter(i => i.kind === 'event' && i.date >= todayStr()).length;
    return [...items.values()].filter(i => i.kind === id).length;
  }
  return '';
};
function renderNav() {
  $('#nav').innerHTML = VIEWS.map(v => v.sep ? '<div class="nav-sep"></div>' :
    `<button type="button" class="nav-item${ui.view === v.id ? ' active' : ''}" data-view="${v.id}"${ui.view === v.id ? ' aria-current="page"' : ''}>${icon(v.icon)}<span>${esc(v.label)}</span><span class="count">${countOf(v.id) || ''}</span></button>`).join('');
  $('#lockBtn').innerHTML = `${icon('lock')}<span>Verrouiller</span>`;
  $('#menuBtn').innerHTML = icon('menu');
}
function go(view) {
  ui.view = view; ui.query = ''; $('#search').value = '';
  if (view !== 'tags') ui.tag = '';
  closeMenu(); renderNav(); render();
  $('#main').scrollTop = 0;
}
const openMenu = () => { $('#side').classList.add('open'); $('#scrim').hidden = false; };
function closeMenu() { $('#side').classList.remove('open'); $('#scrim').hidden = true; }

/* ---------- Affichage ---------- */
const byUpdated = (a, b) => b.updated - a.updated;
const all = () => [...items.values()];
function matches(it, q) {
  const hay = [it.title, it.body, it.url, it.name, it.ref, it.requester, it.place, ...(it.tags || []), ...(it.journal || []).map(j => j.text)].join(' ').toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w));
}
function excerpt(it) {
  if (it.kind === 'link') return it.url || '';
  if (it.kind === 'doc' || it.kind === 'audio') return [it.name, it.size ? fmtSize(it.size) : ''].filter(Boolean).join(' · ');
  if (it.kind === 'event') return [fmtDate(it.date), it.allDay ? 'Toute la journée' : [it.start, it.end].filter(Boolean).join(' – '), it.place].filter(Boolean).join(' · ');
  if (it.kind === 'ticket') return [it.ref, STATUSES[it.status], it.requester].filter(Boolean).join(' · ');
  return it.body || '';
}
function card(it) {
  const k = KINDS[it.kind] || KINDS.note;
  const thumb = it.thumb && String(it.thumb).startsWith('data:image/') ? `<div class="thumb"><img src="${esc(it.thumb)}" alt=""></div>` : '';
  return `<article class="card" data-open="${esc(it.id)}" tabindex="0" role="button" aria-label="${esc(k.label + ' : ' + (it.title || 'Sans titre'))}">
    ${thumb}<div class="card-kind">${icon(k.icon)}<span>${esc(k.label)}</span></div>
    <h4>${esc(it.title || 'Sans titre')}</h4>
    <p>${esc(excerpt(it).slice(0, 300))}</p>
    <div class="meta">${(it.tags || []).slice(0, 4).map(t => `<span class="tag">${esc(t)}</span>`).join('')}<span>${esc(ago(it.updated))}</span></div>
    <button type="button" class="pin${it.pinned ? ' on' : ''}" data-pin="${esc(it.id)}" aria-pressed="${it.pinned ? 'true' : 'false'}" aria-label="${it.pinned ? 'Retirer des épinglés' : 'Épingler'}">${icon('star')}</button>
  </article>`;
}
const grid = list => list.length ? `<div class="grid">${list.map(card).join('')}</div>` : '';
function empty(text, action) {
  return `<div class="empty"><p>${esc(text)}</p>${action ? `<button type="button" class="button primary" data-new="${action}">${icon('plus')}<span>${esc(addLabel(action))}</span></button>` : ''}</div>`;
}
const addLabel = kind => ({ note: 'Nouvelle note', doc: 'Ajouter des fichiers', audio: 'Nouveau mémo', link: 'Nouveau lien', event: 'Nouveau rendez-vous', ticket: 'Nouveau ticket' }[kind] || 'Nouveau');
const viewLabel = () => (VIEWS.find(v => v.id === ui.view) || {}).label || '';

function render() {
  if (!key) return;
  const main = $('#main');
  const addKind = KINDS[ui.view] ? ui.view : (ui.view === 'home' || ui.view === 'pinned' || ui.view === 'tags') ? 'note' : '';
  $('#addBtn').hidden = !addKind || !!ui.query;
  $('#addBtn').dataset.new = addKind;
  $('#addBtn').innerHTML = `${icon('plus')}<span>${esc(addLabel(addKind))}</span>`;
  if (ui.query) {
    $('#viewTitle').textContent = 'Recherche';
    const found = all().filter(it => matches(it, ui.query)).sort(byUpdated);
    main.innerHTML = `<div class="section-head"><h3>${found.length} résultat${found.length > 1 ? 's' : ''} pour « ${esc(ui.query)} »</h3></div>${grid(found) || empty('Aucun élément ne correspond.')}`;
    return;
  }
  $('#viewTitle').textContent = viewLabel();
  const fn = { home: viewHome, pinned: viewPinned, tags: viewTags, event: viewAgenda, ticket: viewTickets, doc: viewDocs, enigma: viewEnigma, settings: viewSettings }[ui.view] || viewKind;
  main.innerHTML = fn();
  if (ui.view === 'settings') fillStorage();
}

function viewHome() {
  const list = all();
  const today = todayStr(), week = ymd(new Date(Date.now() + 7 * 864e5));
  const upcoming = list.filter(i => i.kind === 'event' && i.date >= today && i.date <= week).sort((a, b) => (a.date + (a.start || '')).localeCompare(b.date + (b.start || '')));
  const open = list.filter(i => i.kind === 'ticket' && i.status !== 'resolu').sort((a, b) => (PRIO_ORDER[a.priority] ?? 2) - (PRIO_ORDER[b.priority] ?? 2) || b.updated - a.updated);
  const pinned = list.filter(i => i.pinned).sort(byUpdated);
  const recent = list.filter(i => !i.pinned).sort(byUpdated).slice(0, 8);
  const h = new Date().getHours();
  const hello = h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir';
  const stat = (n, label, view) => `<button type="button" class="stat" data-view="${view}"><b>${n}</b><span>${esc(label)}</span></button>`;
  if (!list.length) return `<p class="lead">${hello}.</p><p class="muted">Votre espace est vide et chiffré. Commencez par une note, un document, un rendez-vous ou un ticket.</p>
    <div class="stats">${['note', 'doc', 'event', 'ticket'].map(k => `<button type="button" class="stat" data-new="${k}"><b>${icon(KINDS[k].icon)}</b><span>${esc(addLabel(k))}</span></button>`).join('')}</div>`;
  return `<p class="lead">${hello}.</p><p class="muted">${new Date().toLocaleDateString('fr-CH', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
    <div class="stats">${stat(open.length, 'tickets ouverts', 'ticket')}${stat(upcoming.length, 'rendez-vous sur 7 jours', 'event')}${stat(list.filter(i => i.kind === 'note').length, 'notes', 'note')}${stat(list.filter(i => i.kind === 'doc').length, 'documents', 'doc')}</div>
    ${upcoming.length ? `<section class="section"><div class="section-head"><h3>Prochains rendez-vous</h3><button type="button" class="link-btn" data-view="event">Agenda</button></div><div class="agenda-list">${upcoming.slice(0, 5).map(eventRow).join('')}</div></section>` : ''}
    ${open.length ? `<section class="section"><div class="section-head"><h3>Tickets à traiter</h3><button type="button" class="link-btn" data-view="ticket">Tous les tickets</button></div><div class="tickets">${open.slice(0, 5).map(ticketRow).join('')}</div></section>` : ''}
    ${pinned.length ? `<section class="section"><div class="section-head"><h3>Épinglés</h3></div>${grid(pinned)}</section>` : ''}
    ${recent.length ? `<section class="section"><div class="section-head"><h3>Récents</h3></div>${grid(recent)}</section>` : ''}`;
}
const viewPinned = () => grid(all().filter(i => i.pinned).sort(byUpdated)) || empty('Rien d’épinglé pour l’instant. Touchez l’étoile d’une fiche pour la retrouver ici.');
function viewKind() {
  const list = all().filter(i => i.kind === ui.view).sort((a, b) => (b.pinned - a.pinned) || b.updated - a.updated);
  return grid(list) || empty(`Aucun élément dans « ${viewLabel()} ».`, ui.view);
}
function viewDocs() {
  const docs = all().filter(i => i.kind === 'doc');
  const filters = { tous: 'Tous', images: 'Images', pdf: 'PDF', autres: 'Autres' };
  const typeOf = d => (d.mime || '').startsWith('image/') ? 'images' : d.mime === 'application/pdf' ? 'pdf' : 'autres';
  const list = docs.filter(d => ui.docFilter === 'tous' || typeOf(d) === ui.docFilter).sort((a, b) => (b.pinned - a.pinned) || b.updated - a.updated);
  return `<div class="actions"><button type="button" class="button primary" data-action="files">${icon('upload')}<span>Importer des fichiers</span></button>
      <button type="button" class="button" data-action="photo">${icon('camera')}<span>Prendre une photo</span></button></div>
    <div class="chips" role="group" aria-label="Filtrer">${Object.entries(filters).map(([k, v]) => `<button type="button" class="chip${ui.docFilter === k ? ' active' : ''}" data-docfilter="${k}">${v} <span class="muted">${k === 'tous' ? docs.length : docs.filter(d => typeOf(d) === k).length}</span></button>`).join('')}</div>
    ${grid(list) || empty('Aucun document. Importez un PDF, une image ou un fichier depuis l’app Fichiers, ou prenez une photo.')}`;
}
function viewTags() {
  const counts = new Map();
  for (const it of items.values()) for (const t of it.tags || []) counts.set(t, (counts.get(t) || 0) + 1);
  const tags = [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], 'fr'));
  if (!tags.length) return empty('Aucune étiquette. Ajoutez-en dans une fiche, séparées par des virgules.');
  const list = ui.tag ? all().filter(i => (i.tags || []).includes(ui.tag)).sort(byUpdated) : [];
  return `<div class="chips">${tags.map(([t, n]) => `<button type="button" class="chip${ui.tag === t ? ' active' : ''}" data-tag="${esc(t)}">${esc(t)} <span class="muted">${n}</span></button>`).join('')}</div>
    ${ui.tag ? grid(list) : '<p class="muted">Choisissez une étiquette pour voir ses fiches.</p>'}`;
}
function eventRow(e) {
  return `<button type="button" class="event" data-open="${esc(e.id)}"><time>${e.allDay ? 'Journée' : esc(e.start || '—')}</time><span><b>${esc(e.title || 'Sans titre')}</b><small>${esc([fmtDate(e.date), e.place].filter(Boolean).join(' · '))}</small></span></button>`;
}
function viewAgenda() {
  const base = ui.month || parseYmd(ui.day); ui.month = new Date(base.getFullYear(), base.getMonth(), 1);
  const m = ui.month, first = new Date(m.getFullYear(), m.getMonth(), 1);
  const startOffset = (first.getDay() + 6) % 7;
  const cells = [];
  const events = all().filter(i => i.kind === 'event');
  const byDay = new Map();
  for (const e of events) byDay.set(e.date, (byDay.get(e.date) || 0) + 1);
  for (let i = 0; i < 42; i++) {
    const d = new Date(m.getFullYear(), m.getMonth(), 1 - startOffset + i), s = ymd(d), n = byDay.get(s) || 0;
    cells.push(`<button type="button" class="day${d.getMonth() !== m.getMonth() ? ' other' : ''}${s === todayStr() ? ' today' : ''}${s === ui.day ? ' sel' : ''}" data-day="${s}" aria-label="${esc(d.toLocaleDateString('fr-CH', { weekday: 'long', day: 'numeric', month: 'long' }))}${n ? ', ' + n + ' rendez-vous' : ''}"><span>${d.getDate()}</span><span class="dots">${'<i></i>'.repeat(Math.min(n, 3))}</span></button>`);
  }
  const sortE = (a, b) => (a.date + (a.allDay ? '' : a.start || '99')).localeCompare(b.date + (b.allDay ? '' : b.start || '99'));
  const dayList = events.filter(e => e.date === ui.day).sort(sortE);
  const next = events.filter(e => e.date > ui.day).sort(sortE).slice(0, 6);
  const dows = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
  return `<div class="cal"><div>
      <div class="cal-head"><h3>${esc(m.toLocaleDateString('fr-CH', { month: 'long', year: 'numeric' }))}</h3>
        <button type="button" class="icon-btn" data-month="-1" aria-label="Mois précédent">${icon('chevL')}</button>
        <button type="button" class="button ghost" data-month="0">Aujourd’hui</button>
        <button type="button" class="icon-btn" data-month="1" aria-label="Mois suivant">${icon('chevR')}</button></div>
      <div class="month">${dows.map(d => `<div class="dow">${d}</div>`).join('')}${cells.join('')}</div></div>
    <div><div class="section-head"><h3>${esc(fmtDate(ui.day))}</h3><button type="button" class="link-btn" data-new="event">Ajouter</button></div>
      <div class="agenda-list">${dayList.map(eventRow).join('') || '<p class="muted">Aucun rendez-vous ce jour-là.</p>'}</div>
      ${next.length ? `<div class="section-head"><h3>Ensuite</h3></div><div class="agenda-list">${next.map(eventRow).join('')}</div>` : ''}</div></div>`;
}
function ticketRow(t) {
  return `<div class="ticket" data-open="${esc(t.id)}" role="button" tabindex="0"><span class="ref">${esc(t.ref || '')}</span>
    <span><b>${esc(t.title || 'Sans titre')}</b><small>${esc([t.requester, t.due ? 'échéance ' + fmtDate(t.due) : '', ago(t.updated)].filter(Boolean).join(' · '))}</small><br>
    <span class="badge ${esc(t.status)}">${esc(STATUSES[t.status] || '')}</span> <span class="badge ${esc(t.priority)}">${esc(PRIORITIES[t.priority] || '')}</span></span>
    <button type="button" class="pin${t.pinned ? ' on' : ''}" data-pin="${esc(t.id)}" aria-pressed="${t.pinned ? 'true' : 'false'}" aria-label="${t.pinned ? 'Retirer des épinglés' : 'Épingler'}">${icon('star')}</button></div>`;
}
function viewTickets() {
  const tickets = all().filter(i => i.kind === 'ticket');
  const groups = { actifs: 'À traiter', ouvert: 'Ouverts', encours: 'En cours', attente: 'En attente', resolu: 'Résolus', tous: 'Tous' };
  const pick = t => ui.status === 'tous' || (ui.status === 'actifs' ? t.status !== 'resolu' : t.status === ui.status);
  const list = tickets.filter(pick).sort((a, b) => (b.pinned - a.pinned) || (PRIO_ORDER[a.priority] ?? 2) - (PRIO_ORDER[b.priority] ?? 2) || b.updated - a.updated);
  return `<div class="chips">${Object.entries(groups).map(([k, v]) => `<button type="button" class="chip${ui.status === k ? ' active' : ''}" data-status="${k}">${v} <span class="muted">${tickets.filter(t => k === 'tous' || (k === 'actifs' ? t.status !== 'resolu' : t.status === k)).length}</span></button>`).join('')}</div>
    ${list.length ? `<div class="tickets">${list.map(ticketRow).join('')}</div>` : empty('Aucun ticket ici.', 'ticket')}`;
}
const viewEnigma = () => `<iframe class="enigma" src="enigma/index.html" title="Enigma"></iframe>`;
function viewSettings() {
  const lockOpts = [1, 2, 5, 10, 15, 30].map(n => `<option value="${n}"${prefs.lockMinutes === n ? ' selected' : ''}>${n} min</option>`).join('');
  return `<div class="settings">
    <section class="panel"><h3>Sauvegarde</h3><p>Crée un fichier chiffré (même mot de passe) à ranger dans l’app Fichiers, sur iCloud Drive ou une clé. C’est votre seul secours si l’iPad est perdu ou réinitialisé.</p>
      <div class="actions"><button type="button" class="button primary" data-action="export">${icon('share')}<span>Créer une sauvegarde</span></button>
      <button type="button" class="button" data-action="import">${icon('upload')}<span>Restaurer / fusionner</span></button></div>
      <p class="small" id="lastBackup">${prefs.lastBackup ? 'Dernière sauvegarde : ' + esc(fmtStamp(prefs.lastBackup)) : 'Aucune sauvegarde faite depuis cet iPad.'}</p></section>
    <section class="panel"><h3>Verrouillage</h3><p>L’appli se verrouille seule après un temps sans activité, et quand elle reste en arrière-plan.</p>
      <label class="field"><span>Verrouiller après</span><select id="lockMinutes">${lockOpts}</select></label></section>
    <section class="panel"><h3>Mot de passe</h3><p>Le changer rechiffre toutes les données. Les anciennes sauvegardes gardent l’ancien mot de passe.</p>
      <button type="button" class="button" data-action="password">${icon('lock')}<span>Changer le mot de passe</span></button></section>
    <section class="panel"><h3>Stockage</h3><p id="storageText">Calcul…</p><div class="meter"><i id="storageBar"></i></div></section>
    <section class="panel"><h3>Effacer cet espace</h3><p>Supprime définitivement toutes les données de cet iPad. Faites d’abord une sauvegarde.</p>
      <button type="button" class="button danger" data-action="wipe">${icon('trash')}<span>Tout effacer</span></button></section>
    <p class="small muted">SupportDesk iPad ${VERSION} · données chiffrées AES-256 sur cet appareil · aucune connexion à un serveur.</p></div>`;
}
async function fillStorage() {
  let text = 'Information indisponible sur ce navigateur.', ratio = 0;
  try {
    const est = await navigator.storage?.estimate?.();
    const persisted = await navigator.storage?.persisted?.();
    if (est) { ratio = est.quota ? est.usage / est.quota : 0; text = `${fmtSize(est.usage || 0)} utilisés sur ${fmtSize(est.quota || 0)} disponibles. `; }
    text += persisted ? 'Stockage protégé : Safari ne l’effacera pas de lui-même.' : 'Stockage non protégé : ajoutez l’appli à l’écran d’accueil et faites des sauvegardes régulières.';
  } catch { /* garder le texte par défaut */ }
  const t = $('#storageText'), b = $('#storageBar');
  if (t) t.textContent = text;
  if (b) b.style.width = Math.min(100, Math.round(ratio * 100)) + '%';
}

/* ---------- Dialogues ---------- */
const dlg = $('#dlg');
let dlgClose = null;
function openDialog(html, onClose) {
  $('#dlgBody').innerHTML = html;
  dlgClose = onClose || null;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
function closeDialog() {
  if (dlg.open) dlg.close();
  else finishDialog();
}
function finishDialog() {
  const cb = dlgClose; dlgClose = null;
  $('#dlgBody').innerHTML = '';
  if (cb) cb();
}
dlg.addEventListener('close', finishDialog);
dlg.addEventListener('cancel', e => { if (recording) e.preventDefault(); });
const head = (title, extra = '') => `<div class="dlg-head"><h3>${esc(title)}</h3>${extra}<button type="button" class="icon-btn" data-close aria-label="Fermer">${icon('close')}</button></div>`;

function confirmBox(title, text, okLabel, danger, typed) {
  return new Promise(resolve => {
    let answered = false;
    openDialog(`${head(title)}<div class="dlg-body"><p>${esc(text)}</p>${typed ? `<label class="field"><span>Tapez ${esc(typed)} pour confirmer</span><input id="cfType" autocomplete="off" autocapitalize="characters"></label>` : ''}</div>
      <div class="dlg-foot actions"><span class="spacer"></span><button type="button" class="button" data-close>Annuler</button><button type="button" class="button ${danger ? 'danger' : 'primary'}" id="cfOk">${esc(okLabel)}</button></div>`, () => { if (!answered) resolve(false); });
    $('#cfOk').addEventListener('click', () => {
      if (typed && $('#cfType').value.trim().toUpperCase() !== typed) { toast(`Tapez ${typed} pour confirmer.`); return; }
      answered = true; resolve(true); closeDialog();
    });
  });
}
function askPassword(title, text) {
  return new Promise(resolve => {
    let answered = false;
    openDialog(`${head(title)}<form class="dlg-body" id="pwForm"><p>${esc(text)}</p><label class="field"><span>Mot de passe</span><input id="pwInput" type="password" autocomplete="current-password" required></label>
      <div class="actions"><span class="spacer"></span><button type="button" class="button" data-close>Annuler</button><button class="button primary" type="submit">Continuer</button></div></form>`, () => { if (!answered) resolve(null); });
    $('#pwForm').addEventListener('submit', e => { e.preventDefault(); answered = true; const v = $('#pwInput').value; closeDialog(); resolve(v); });
    setTimeout(() => $('#pwInput')?.focus(), 60);
  });
}

/* ---------- Éditeur de fiche ---------- */
function newItem(kind) {
  if (kind === 'doc') { $('#fileInput').click(); return; }
  if (kind === 'audio') { recorderDialog(); return; }
  const base = { id: uid(), kind, title: '', body: '', tags: ui.view === 'tags' && ui.tag ? [ui.tag] : [], pinned: false };
  if (kind === 'event') Object.assign(base, { date: ui.day || todayStr(), start: '09:00', end: '10:00', allDay: false, place: '' });
  if (kind === 'ticket') Object.assign(base, { ref: nextTicketRef(), status: 'ouvert', priority: 'normale', requester: '', due: '', journal: [] });
  if (kind === 'link') base.url = '';
  editItem(base, true);
}

async function editItem(it, isNew) {
  const k = KINDS[it.kind];
  const f = (id, label, value, type = 'text', attrs = '') => `<label class="field"><span>${esc(label)}</span><input id="${id}" type="${type}" value="${esc(value)}" ${attrs}></label>`;
  let top = '', fields = '';
  if (it.kind === 'doc' || it.kind === 'audio') top = `<div class="preview" id="pv"><p class="muted">Déchiffrement…</p></div>
      <div class="actions"><span class="file-meta">${esc([it.name, it.mime, it.size ? fmtSize(it.size) : ''].filter(Boolean).join(' · '))}</span><span class="spacer"></span>
      <a class="button" id="pvOpen" href="#" target="_blank" rel="noopener" hidden>${icon('open')}<span>Ouvrir</span></a>
      <button type="button" class="button" data-action="sharefile">${icon('share')}<span>Partager / Enregistrer</span></button></div>`;
  if (it.kind === 'link') fields += f('fUrl', 'Adresse (https://…)', it.url, 'text', 'inputmode="url" autocorrect="off" spellcheck="false" autocapitalize="off" placeholder="https://"');
  if (it.kind === 'event') fields += `<div class="row">${f('fDate', 'Date', it.date, 'date')}${f('fStart', 'Début', it.start, 'time')}${f('fEnd', 'Fin', it.end, 'time')}</div>
      <label class="check"><input id="fAllDay" type="checkbox"${it.allDay ? ' checked' : ''}><span>Toute la journée</span></label>${f('fPlace', 'Lieu', it.place)}`;
  if (it.kind === 'ticket') fields += `<div class="row">${f('fRequester', 'Demandeur', it.requester)}${f('fDue', 'Échéance', it.due, 'date')}</div>
      <div class="row"><label class="field"><span>Statut</span><select id="fStatus">${Object.entries(STATUSES).map(([v, l]) => `<option value="${v}"${it.status === v ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
      <label class="field"><span>Priorité</span><select id="fPriority">${Object.entries(PRIORITIES).map(([v, l]) => `<option value="${v}"${it.priority === v ? ' selected' : ''}>${l}</option>`).join('')}</select></label></div>`;
  const bodyLabel = { note: 'Texte', link: 'Notes', event: 'Notes', ticket: 'Description', doc: 'Notes', audio: 'Notes' }[it.kind];
  const journal = it.kind === 'ticket' ? `<div><div class="section-head"><h3>Suivi</h3></div>
      <ul class="journal" id="journal">${(it.journal || []).slice().reverse().map(j => `<li><time>${esc(fmtStamp(j.at))}</time>${esc(j.text)}</li>`).join('') || '<li class="muted">Aucune intervention notée.</li>'}</ul>
      <label class="field"><span>Ajouter une intervention</span><textarea id="fJournal" rows="3" placeholder="Ce qui a été fait, à qui, résultat…"></textarea></label></div>` : '';
  const title = isNew ? (it.kind === 'ticket' ? `Nouveau ticket ${it.ref}` : addLabel(it.kind)) : (it.kind === 'ticket' ? `${it.ref} · ${it.title}` : it.title || k.label);
  const pinBtn = isNew ? '' : `<button type="button" class="pin${it.pinned ? ' on' : ''}" data-pin-dlg aria-pressed="${it.pinned ? 'true' : 'false'}" aria-label="Épingler">${icon('star')}</button>`;
  openDialog(`${head(title, pinBtn)}<form class="dlg-body" id="itemForm" autocomplete="off">${top}
      ${f('fTitle', 'Titre', it.title, 'text', 'required maxlength="200"')}${fields}
      <label class="field"><span>${esc(bodyLabel)}</span><textarea id="fBody"${it.kind === 'note' ? ' rows="12"' : ' rows="5"'}${it.mono ? ' class="mono"' : ''}>${esc(it.body)}</textarea></label>
      ${it.kind === 'note' ? `<label class="check"><input id="fMono" type="checkbox"${it.mono ? ' checked' : ''}><span>Texte à chasse fixe (commandes, code)</span></label>` : ''}
      ${f('fTags', 'Étiquettes (séparées par des virgules)', (it.tags || []).join(', '), 'text', 'autocapitalize="off"')}${journal}
      ${isNew ? '' : `<p class="small muted">Créé ${esc(fmtStamp(it.created))} · modifié ${esc(ago(it.updated))}</p>`}</form>
    <div class="dlg-foot actions">${isNew ? '' : `<button type="button" class="button danger" id="fDelete">${icon('trash')}<span>Supprimer</span></button>`}
      ${it.kind === 'link' && !isNew && /^https?:\/\//i.test(it.url || '') ? `<a class="button" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${icon('open')}<span>Ouvrir le lien</span></a>` : ''}
      <span class="spacer"></span><button type="button" class="button" data-close>Annuler</button><button type="submit" form="itemForm" class="button primary">Enregistrer</button></div>`);
  if (it.kind === 'note') $('#fMono').addEventListener('change', e => $('#fBody').classList.toggle('mono', e.target.checked));
  if (it.kind === 'event') { const sync = () => { $('#fStart').disabled = $('#fEnd').disabled = $('#fAllDay').checked; }; $('#fAllDay').addEventListener('change', sync); sync(); }
  if (!isNew) $('[data-pin-dlg]').addEventListener('click', async e => {
    await togglePin(it.id);
    e.currentTarget.classList.toggle('on', !!it.pinned); e.currentTarget.setAttribute('aria-pressed', String(!!it.pinned));
  });
  if (it.kind === 'doc' || it.kind === 'audio') {
    showPreview(it);
    $('[data-action="sharefile"]').addEventListener('click', () => shareFile(it));
  }
  $('#itemForm').addEventListener('submit', async e => {
    e.preventDefault();
    const v = id => $(id)?.value ?? '';
    const next = { ...it, title: v('#fTitle').trim() || 'Sans titre', body: v('#fBody'), tags: cleanTags(v('#fTags')) };
    if (it.kind === 'note') next.mono = $('#fMono').checked;
    if (it.kind === 'link') {
      let url = v('#fUrl').trim();
      if (url && !/^[a-z][a-z0-9+.-]*:/i.test(url)) url = 'https://' + url;
      if (url && !/^https?:\/\//i.test(url)) { toast('Seules les adresses http et https sont acceptées.'); return; }
      next.url = url;
    }
    if (it.kind === 'event') {
      if (!v('#fDate')) { toast('Choisissez une date.'); return; }
      Object.assign(next, { date: v('#fDate'), start: v('#fStart'), end: v('#fEnd'), allDay: $('#fAllDay').checked, place: v('#fPlace').trim() });
      if (!next.allDay && next.start && next.end && next.end < next.start) { toast('L’heure de fin est avant le début.'); return; }
    }
    if (it.kind === 'ticket') {
      Object.assign(next, { requester: v('#fRequester').trim(), due: v('#fDue'), status: v('#fStatus'), priority: v('#fPriority') });
      const note = v('#fJournal').trim();
      next.journal = [...(it.journal || [])];
      if (note) next.journal.push({ at: Date.now(), text: note });
      if (!isNew && it.status !== next.status) next.journal.push({ at: Date.now(), text: `Statut : ${STATUSES[it.status]} → ${STATUSES[next.status]}` });
    }
    try {
      await saveItem(next);
      if (it.kind === 'event') { ui.day = next.date; ui.month = null; }
      closeDialog(); render(); renderNav(); toast('Enregistré');
    } catch (err) { console.error(err); toast('Échec de l’enregistrement : ' + (err?.message || err), 5000); }
  });
  $('#fDelete')?.addEventListener('click', async () => {
    if (!(await confirmBox('Supprimer ?', `« ${it.title || 'Sans titre'} » sera supprimé définitivement de cet iPad.`, 'Supprimer', true))) { editItem(items.get(it.id) || it); return; }
    await removeItem(it); render(); renderNav(); toast('Supprimé');
  });
  if (isNew) setTimeout(() => $('#fTitle')?.focus(), 80);
}

async function showPreview(it) {
  const pv = $('#pv');
  try {
    const url = await fileUrl(it);
    if (!$('#pv')) return;
    const mime = it.mime || '';
    if (mime.startsWith('image/')) pv.innerHTML = `<img src="${esc(url)}" alt="${esc(it.title)}">`;
    else if (mime === 'application/pdf') pv.innerHTML = `<iframe src="${esc(url)}" title="${esc(it.title)}"></iframe>`;
    else if (mime.startsWith('audio/')) pv.innerHTML = `<audio controls src="${esc(url)}" preload="metadata"></audio>`;
    else if (mime.startsWith('video/')) pv.innerHTML = `<video controls playsinline src="${esc(url)}"></video>`;
    else pv.innerHTML = '<p class="muted">Pas d’aperçu pour ce type de fichier. Utilisez « Ouvrir » ou « Partager ».</p>';
    const a = $('#pvOpen'); if (a) { a.href = url; a.hidden = false; }
  } catch (e) { if (pv) pv.innerHTML = `<p class="error">${esc(e?.message || 'Fichier illisible.')}</p>`; }
}
async function shareFile(it) {
  try {
    const rec = await dbGet('blobs', it.fileId);
    const file = new File([await openBlob(key, rec)], it.name || 'fichier', { type: it.mime || 'application/octet-stream' });
    await deliver(file, it.title);
  } catch (e) { if (e?.name !== 'AbortError') toast('Partage impossible : ' + (e?.message || e), 4000); }
}
async function deliver(file, title) {
  if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title }); return; }
  const url = URL.createObjectURL(file); urls.add(url);
  const a = document.createElement('a'); a.href = url; a.download = file.name; document.body.append(a); a.click(); a.remove();
}

/* ---------- Import de fichiers ---------- */
async function importFiles(files, kind = 'doc') {
  if (!files?.length) return;
  let ok = 0;
  toast(`Chiffrement de ${files.length} fichier(s)…`, 60000);
  for (const file of files) {
    try {
      const fileId = await storeFile(file);
      const isAudio = (file.type || '').startsWith('audio/') || kind === 'audio';
      const item = { id: uid(), kind: isAudio ? 'audio' : 'doc', title: file.name.replace(/\.[^.]+$/, '') || 'Fichier', body: '', tags: [], pinned: false,
        fileId, name: file.name, mime: file.type || 'application/octet-stream', size: file.size };
      if ((file.type || '').startsWith('image/')) item.thumb = await thumbnail(file);
      await saveItem(item); ok++;
    } catch (e) { console.error(e); toast(String(e?.message || e), 5000); await sleep(1500); }
  }
  render(); renderNav();
  toast(ok ? `${ok} fichier(s) ajouté(s) et chiffré(s).` : 'Aucun fichier ajouté.');
}
for (const [sel, kind] of [['#fileInput', 'doc'], ['#photoInput', 'doc'], ['#audioInput', 'audio']]) {
  $(sel).addEventListener('change', async e => { const files = [...e.target.files]; e.target.value = ''; await importFiles(files, kind); });
}

/* ---------- Mémos vocaux ---------- */
function recorderDialog() {
  const can = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  openDialog(`${head('Nouveau mémo vocal')}<div class="dlg-body">
      ${can ? `<div class="rec"><div class="rec-time" id="recTime">0:00</div>
        <button type="button" class="rec-btn" id="recBtn" aria-label="Démarrer l’enregistrement">${icon('mic')}</button>
        <p class="muted" id="recHint">Touchez pour enregistrer. L’iPad demandera l’accès au micro la première fois.</p></div>
        <label class="field"><span>Titre</span><input id="recTitle" value="${esc('Mémo du ' + new Date().toLocaleString('fr-CH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }))}"></label>`
      : '<p>L’enregistrement direct n’est pas disponible ici. Importez un fichier audio (par exemple depuis Dictaphone → Partager → Enregistrer dans Fichiers).</p>'}
      <button type="button" class="button" data-action="audiofile">${icon('upload')}<span>Importer un fichier audio</span></button></div>`,
    () => { if (recording) stopRecording(true); });
  $('#recBtn')?.addEventListener('click', () => recording ? stopRecording(false) : startRecording());
}
async function startRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported?.(t)) || '';
    const rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
    const chunks = [];
    rec.ondataavailable = e => { if (e.data?.size) chunks.push(e.data); };
    recording = { rec, stream, chunks, started: Date.now(), discard: false, timer: setInterval(() => {
      const s = Math.floor((Date.now() - recording.started) / 1000), t = $('#recTime');
      if (t) t.textContent = `${Math.floor(s / 60)}:${pad(s % 60)}`;
    }, 250) };
    rec.onstop = () => finishRecording(chunks, rec.mimeType || type || 'audio/mp4');
    rec.start(1000);
    const b = $('#recBtn'); b.classList.add('on'); b.innerHTML = icon('stop'); b.setAttribute('aria-label', 'Arrêter et enregistrer');
    $('#recHint').textContent = 'Enregistrement… Touchez pour arrêter et garder le mémo.';
  } catch (e) {
    toast(e?.name === 'NotAllowedError' ? 'Accès au micro refusé. Autorisez-le dans Réglages › Safari › Micro.' : 'Micro indisponible : ' + (e?.message || e), 5000);
  }
}
function stopRecording(discard) {
  if (!recording) return;
  recording.discard = discard;
  clearInterval(recording.timer);
  try { recording.rec.state !== 'inactive' ? recording.rec.stop() : finishRecording(recording.chunks, recording.rec.mimeType); } catch { /* déjà arrêté */ }
  for (const t of recording.stream.getTracks()) t.stop();
}
async function finishRecording(chunks, mime) {
  const r = recording; recording = null;
  if (!r || r.discard || !key || !chunks.length) return;
  const ext = mime.includes('mp4') ? 'm4a' : mime.includes('ogg') ? 'ogg' : 'webm';
  const title = ($('#recTitle')?.value || '').trim() || 'Mémo vocal';
  const file = new File(chunks, `${title.replace(/[\\/:*?"<>|]/g, '-')}.${ext}`, { type: mime.split(';')[0] });
  try {
    const fileId = await storeFile(file);
    await saveItem({ id: uid(), kind: 'audio', title, body: '', tags: [], pinned: false, fileId, name: file.name, mime: file.type, size: file.size, duration: Math.round((Date.now() - r.started) / 1000) });
    closeDialog(); if (ui.view !== 'audio') go('audio'); else { render(); renderNav(); }
    toast('Mémo enregistré et chiffré.');
  } catch (e) { toast('Échec de l’enregistrement : ' + (e?.message || e), 5000); }
}

/* ---------- Sauvegarde, restauration, mot de passe ---------- */
async function exportBackup() {
  toast('Préparation de la sauvegarde…', 60000);
  try {
    const parts = [JSON.stringify({ format: 'supportdesk-ipad-backup', version: 1, created: new Date().toISOString(), app: VERSION,
      kdf: { name: 'PBKDF2-SHA-256', iterations: meta.iterations, salt: b64(meta.salt) }, check: { iv: b64(meta.check.iv), ct: b64(meta.check.ct) } }).slice(0, -1)];
    for (const store of ['items', 'blobs']) {
      parts.push(`,"${store}":[`);
      let first = true;
      for (const rec of await dbAll(store)) { parts.push((first ? '' : ',') + JSON.stringify({ id: rec.id, iv: b64(rec.iv), ct: b64(rec.ct) })); first = false; }
      parts.push(']');
    }
    parts.push('}');
    const name = `SupportDesk-iPad-${todayStr()}.sauvegarde.json`;
    await deliver(new File(parts, name, { type: 'application/json' }), 'Sauvegarde SupportDesk');
    prefs.lastBackup = Date.now(); await savePrefs();
    if (ui.view === 'settings') render();
    toast('Sauvegarde créée. Rangez-la dans Fichiers ou sur iCloud Drive.', 4500);
  } catch (e) { if (e?.name === 'AbortError') toast('Sauvegarde annulée.'); else toast('Échec de la sauvegarde : ' + (e?.message || e), 5000); }
}
async function readBackup(file) {
  const data = JSON.parse(await file.text());
  if (data?.format !== 'supportdesk-ipad-backup' || !Array.isArray(data.items) || !Array.isArray(data.blobs) || !data.kdf?.salt) throw new Error('Ce fichier n’est pas une sauvegarde SupportDesk iPad.');
  const pass = await askPassword('Mot de passe de la sauvegarde', 'Entrez le mot de passe utilisé au moment où cette sauvegarde a été créée.');
  if (pass == null) return null;
  toast('Vérification…', 60000);
  const bmeta = { salt: unb64(data.kdf.salt), iterations: Number(data.kdf.iterations) || ITERATIONS, check: { iv: unb64(data.check.iv), ct: unb64(data.check.ct) } };
  const bkey = await deriveKey(pass, bmeta.salt, bmeta.iterations);
  if (!(await checkKey(bkey, bmeta))) throw new Error('Mot de passe incorrect pour cette sauvegarde.');
  const rec = r => ({ id: String(r.id), iv: unb64(r.iv), ct: unb64(r.ct) });
  return { data, bmeta, bkey, items: data.items.map(rec), blobs: data.blobs.map(rec) };
}
async function importBackup(file) {
  try {
    const b = await readBackup(file); if (!b) return;
    let added = 0, updated = 0, skipped = 0;
    const blobMap = new Map(b.blobs.map(r => [r.id, r]));
    const itemRecs = [], blobRecs = [], merged = [];
    for (const r of b.items) {
      const it = await openItem(b.bkey, r);
      const cur = items.get(it.id);
      if (cur && cur.updated >= it.updated) { skipped++; continue; }
      if (it.fileId && blobMap.has(it.fileId)) blobRecs.push(await sealBlob(key, it.fileId, await openBlob(b.bkey, blobMap.get(it.fileId))));
      itemRecs.push(await sealItem(key, it));
      cur ? updated++ : added++;
      merged.push(it);
    }
    const t = idb.transaction(['items', 'blobs'], 'readwrite');
    for (const r of blobRecs) t.objectStore('blobs').put(r);
    for (const r of itemRecs) t.objectStore('items').put(r);
    await done(t);
    for (const it of merged) items.set(it.id, it);
    render(); renderNav();
    toast(`Restauration : ${added} ajouté(s), ${updated} mis à jour, ${skipped} déjà à jour.`, 5000);
  } catch (e) { console.error(e); toast(String(e?.message || e), 5000); }
}
async function restoreAtSetup(file) {
  try {
    const b = await readBackup(file); if (!b) return;
    const m = { id: 'vault', v: 1, salt: b.bmeta.salt, iterations: b.bmeta.iterations, check: b.bmeta.check, created: Date.now() };
    const t = idb.transaction(['meta', 'items', 'blobs'], 'readwrite');
    for (const r of b.items) t.objectStore('items').put(r);
    for (const r of b.blobs) t.objectStore('blobs').put(r);
    t.objectStore('meta').put(m);
    await done(t);
    meta = m; key = b.bkey;
    try { await navigator.storage?.persist?.(); } catch { /* facultatif */ }
    await enter();
    toast('Sauvegarde restaurée. Le mot de passe est celui de la sauvegarde.', 5000);
  } catch (e) { console.error(e); gateError(String(e?.message || e)); }
}
function passwordDialog() {
  openDialog(`${head('Changer le mot de passe')}<form class="dlg-body" id="cpForm" autocomplete="off">
      <label class="field"><span>Mot de passe actuel</span><input id="cpOld" type="password" required autocomplete="current-password"></label>
      <label class="field"><span>Nouveau mot de passe (10 caractères minimum)</span><input id="cpNew" type="password" required minlength="10" autocomplete="new-password"></label>
      <label class="field"><span>Confirmer le nouveau</span><input id="cpNew2" type="password" required minlength="10" autocomplete="new-password"></label>
      <div class="actions"><span class="spacer"></span><button type="button" class="button" data-close>Annuler</button><button class="button primary" type="submit" id="cpOk">Changer</button></div></form>`);
  $('#cpForm').addEventListener('submit', async e => {
    e.preventDefault();
    const oldP = $('#cpOld').value, n1 = $('#cpNew').value, n2 = $('#cpNew2').value;
    if (n1.length < 10) return toast('Le nouveau mot de passe doit faire au moins 10 caractères.');
    if (n1 !== n2) return toast('Les deux nouveaux mots de passe ne sont pas identiques.');
    $('#cpOk').disabled = true; $('#cpOk').textContent = 'Rechiffrement…';
    try {
      const oldKey = await deriveKey(oldP, meta.salt, meta.iterations);
      if (!(await checkKey(oldKey, meta))) { toast('Mot de passe actuel incorrect.'); return; }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const nk = await deriveKey(n1, salt, ITERATIONS);
      const newItems = [], newBlobs = [];
      for (const r of await dbAll('items')) newItems.push(await sealItem(nk, await openItem(oldKey, r)));
      for (const r of await dbAll('blobs')) newBlobs.push(await sealBlob(nk, r.id, await openBlob(oldKey, r)));
      const m = { ...meta, salt, iterations: ITERATIONS, check: await seal(nk, enc.encode(CHECK_TEXT), 'check') };
      const t = idb.transaction(['meta', 'items', 'blobs'], 'readwrite');
      for (const r of newItems) t.objectStore('items').put(r);
      for (const r of newBlobs) t.objectStore('blobs').put(r);
      t.objectStore('meta').put(m);
      await done(t);
      meta = m; key = nk;
      closeDialog(); toast('Mot de passe changé. Faites une nouvelle sauvegarde.', 4500);
    } catch (err) { console.error(err); toast('Échec : ' + (err?.message || err) + '. Rien n’a été modifié.', 5000); }
    finally { const b = $('#cpOk'); if (b) { b.disabled = false; b.textContent = 'Changer'; } }
  });
}
async function wipeAll() {
  if (!(await confirmBox('Tout effacer ?', 'Toutes les données de cet iPad seront supprimées définitivement. Seule une sauvegarde permettra de les retrouver.', 'Tout effacer', true, 'EFFACER'))) return;
  key = null; items.clear();
  idb.close();
  await new Promise(res => { const r = indexedDB.deleteDatabase(DB_NAME); r.onsuccess = r.onerror = r.onblocked = () => res(); });
  location.reload();
}
async function savePrefs() { try { await dbPut('meta', { id: 'prefs', value: prefs }); } catch { /* sans importance */ } }

/* ---------- Événements ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('button,[data-open],a[href="#"]');
  if (!t) return;
  if (t.matches('a[href="#"]')) { e.preventDefault(); return; }
  const d = t.dataset;
  if ('close' in d) { closeDialog(); return; }
  if (d.pin) { e.stopPropagation(); await togglePin(d.pin); return; }
  if (d.view) { go(d.view); return; }
  if (d.new) { newItem(d.new); return; }
  if (d.open) { const it = items.get(d.open); if (it) editItem(it); return; }
  if (d.tag !== undefined && t.classList.contains('chip')) { ui.tag = ui.tag === d.tag ? '' : d.tag; render(); return; }
  if (d.status) { ui.status = d.status; render(); return; }
  if (d.docfilter) { ui.docFilter = d.docfilter; render(); return; }
  if (d.day) { ui.day = d.day; render(); return; }
  if (d.month !== undefined) {
    if (d.month === '0') { ui.day = todayStr(); ui.month = null; }
    else { const m = ui.month || new Date(); ui.month = new Date(m.getFullYear(), m.getMonth() + Number(d.month), 1); }
    render(); return;
  }
  const action = d.action;
  if (action === 'files') $('#fileInput').click();
  else if (action === 'photo') $('#photoInput').click();
  else if (action === 'audiofile') { closeDialog(); $('#audioInput').click(); }
  else if (action === 'export') exportBackup();
  else if (action === 'import') { $('#backupInput').dataset.mode = 'merge'; $('#backupInput').click(); }
  else if (action === 'password') passwordDialog();
  else if (action === 'wipe') wipeAll();
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-open][role="button"]')) { e.preventDefault(); e.target.click(); }
});
$('#menuBtn').addEventListener('click', openMenu);
$('#scrim').addEventListener('click', closeMenu);
$('#lockBtn').addEventListener('click', lock);
$('#addBtn').addEventListener('click', e => newItem(e.currentTarget.dataset.new || 'note'));
$('#search').addEventListener('input', e => { ui.query = e.target.value.trim(); render(); });
$('#main').addEventListener('change', async e => {
  if (e.target.id === 'lockMinutes') { prefs.lockMinutes = Number(e.target.value) || 5; await savePrefs(); toast('Réglage enregistré'); }
});
$('#gateRestore').addEventListener('click', () => { $('#backupInput').dataset.mode = 'setup'; $('#backupInput').click(); });
$('#backupInput').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  if (e.target.dataset.mode === 'setup') await restoreAtSetup(file); else await importBackup(file);
});

/* ---------- Mises à jour de l'appli ---------- */
function registerWorker() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('sw.js').then(reg => {
    const offer = w => { $('#updateBar').hidden = false; $('#updateBtn').onclick = () => { w.postMessage('skip-waiting'); }; };
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); });
    });
    setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
  }).catch(() => { /* hors https : l'appli marche sans mode hors connexion */ });
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
}

start();
}
