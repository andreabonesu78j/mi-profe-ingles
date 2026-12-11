// Data layer, router and small helpers. Screens only talk to the functions exported here.
import { useEffect, useState } from 'preact/hooks';

export const L = window.LUNA || { base: '/espiritualidad/', rest: '/wp-json/luna/v1/', nonce: '', assets: '', user: null };

/** The website signs requests with the WordPress nonce; the phone app with its own sign-in token. */
function authHeaders() {
  return L.token ? { Authorization: 'Bearer ' + L.token, 'X-Lumia-Token': L.token } : { 'X-WP-Nonce': L.nonce };
}

async function api(path, opts = {}) {
  const res = await fetch(L.rest + path, {
    credentials: 'same-origin',
    ...opts,
    headers: { 'Content-Type': 'application/json', ...authHeaders(), ...(opts.headers || {}) },
  });
  if (!res.ok) throw new Error('http ' + res.status);
  return res.json();
}

// ---- cards: fetched once, kept in localStorage per plugin version so the library opens instantly
let cardsPromise = null;
const CARDS_KEY = 'luna_cards_' + (L.version || '0');
export function loadCards() {
  if (cardsPromise) return cardsPromise;
  try {
    const cached = JSON.parse(localStorage.getItem(CARDS_KEY) || 'null');
    if (Array.isArray(cached) && cached.length === 78) return (cardsPromise = Promise.resolve(cached));
  } catch (e) { /* private mode */ }
  cardsPromise = api('cards').then((cards) => {
    try { localStorage.setItem(CARDS_KEY, JSON.stringify(cards)); } catch (e) { /* full */ }
    return cards;
  });
  cardsPromise.catch(() => { cardsPromise = null; });
  return cardsPromise;
}

export function useCards() {
  const [state, set] = useState({ cards: null, error: false });
  const load = () => {
    set({ cards: null, error: false });
    loadCards().then((cards) => set({ cards, error: false }), () => set({ cards: null, error: true }));
  };
  useEffect(load, []);
  return { ...state, retry: load };
}

// ---- card of the day
export function todayLocal() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
const DAILY_KEY = 'luna_daily_' + (L.user ? L.user.id : 'guest');
export function savedDaily() {
  try {
    const d = JSON.parse(localStorage.getItem(DAILY_KEY) || 'null');
    return d && d.date === todayLocal() ? d : null;
  } catch (e) { return null; }
}
/** Signed-in: the server draws and keeps it (one per day, streak). Guests: drawn here and kept on this device. */
export async function drawDaily() {
  const have = savedDaily();
  if (have) return have;
  let d;
  if (L.user) {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const r = await api('daily', { method: 'POST', body: JSON.stringify({ tz }) });
    d = { date: r.date, id: r.card.id, rev: r.reversed, streak: r.streak };
  } else {
    const n = new Uint32Array(2);
    crypto.getRandomValues(n);
    d = { date: todayLocal(), id: n[0] % 78, rev: n[1] % 100 < 30 };
  }
  try { localStorage.setItem(DAILY_KEY, JSON.stringify(d)); } catch (e) { /* ignore */ }
  return d;
}

export function loadMe() {
  return L.user ? api('me') : Promise.resolve(null);
}

// ---- router: paths under L.base, history API
const listeners = new Set();
export function currentPath() {
  const p = location.pathname;
  return p.startsWith(L.base) ? p.slice(L.base.length).replace(/\/+$/, '') : '';
}
export function navigate(path) {
  const url = L.base + (path ? path.replace(/^\/|\/$/g, '') + '/' : '');
  if (url !== location.pathname) history.pushState({}, '', url);
  listeners.forEach((f) => f());
  window.scrollTo(0, 0);
}
export function useRoute() {
  const [path, setPath] = useState(currentPath());
  useEffect(() => {
    const f = () => setPath(currentPath());
    listeners.add(f);
    window.addEventListener('popstate', f);
    return () => { listeners.delete(f); window.removeEventListener('popstate', f); };
  }, []);
  return path;
}
export const href = (path) => L.base + (path ? path + '/' : '');
/** Internal links: left click without modifiers stays inside the app. */
export function onLink(e) {
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a || a.target || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || !url.pathname.startsWith(L.base)) return;
  if (url.pathname === L.base) return; // the landing page is served by PHP: full page load
  e.preventDefault();
  navigate(url.pathname.slice(L.base.length));
}

export const SUITS = {
  none: 'Arcano mayor', wands: 'Bastos', cups: 'Copas', swords: 'Espadas', pentacles: 'Oros',
};
export function cardSubtitle(c) {
  if (c.arcana === 'major') return 'Arcano mayor · ' + c.number;
  return 'Arcano menor · ' + SUITS[c.suit];
}
export function displayName() {
  if (!L.user || !L.user.name) return '';
  const first = L.user.name.trim().split(/\s+/)[0];
  if (first.includes('@')) return ''; // an email is not a name
  return first.length > 24 ? first.slice(0, 24) + '…' : first;
}

// ---- readings
export async function apiJson(path, opts = {}) {
  const res = await fetch(L.rest + path, {
    credentials: 'same-origin', ...opts,
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
  });
  let body = null;
  try { body = await res.json(); } catch (e) { /* empty */ }
  if (!res.ok) { const err = new Error((body && body.message) || 'http ' + res.status); err.status = res.status; throw err; }
  return body;
}
export const createReading = (data) => apiJson('readings', { method: 'POST', body: JSON.stringify(data) });
export const getReading = (token) => apiJson('readings/' + token);
export const generateReading = (token) => apiJson('readings/' + token + '/generate', { method: 'POST' });
export const listReadings = () => apiJson('readings');
export const reportReading = (token, reason) => apiJson('readings/' + token + '/report', { method: 'POST', body: JSON.stringify({ reason }) });
