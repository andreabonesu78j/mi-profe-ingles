// App shell for Android/iOS: restores the session (optionally behind fingerprint / face), offers Google sign-in,
// the daily reminder and haptics, then starts the same Lumia Tarot screens the website uses.
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { Browser } from '@capacitor/browser';
import { Preferences } from '@capacitor/preferences';
import { SocialLogin } from '@capgo/capacitor-social-login';
import { NativeBiometric, BiometryType } from '@capgo/capacitor-native-biometric';
import { AdMob, AdmobConsentStatus } from '@capacitor-community/admob';

const L = window.LUNA;
const native = Capacitor.isNativePlatform();
const SERVER = 'luminanima.com';
const BIO_KEY = 'lumia_bio';
const REMINDER_ID = 9001;
// AdMob: rewarded ad that unlocks one extra 3-card reading. ADS_TESTING shows Google's test ads (no earnings):
// keep it true until the app is public and AdMob has approved it, so nobody clicks real ads during the test.
const ADS_TESTING = true;
const REWARDED_ID = 'ca-app-pub-1899604564711174/4771954562';

// ---------- small helpers
async function rest(path, opts = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (L.token) { headers.Authorization = 'Bearer ' + L.token; headers['X-Lumia-Token'] = L.token; }
  const res = await fetch(L.rest + path, { ...opts, headers });
  let body = null;
  try { body = await res.json(); } catch (e) { /* empty */ }
  if (!res.ok) throw new Error((body && body.message) || 'No pudimos conectar. Revisa tu internet.');
  return body;
}
const bioEnabled = () => localStorage.getItem(BIO_KEY) === '1';

// The session lives in the app's private storage (other apps cannot read it). Fingerprint / face only
// gates opening it: some phones' keystores refuse to encrypt, which made sign-in fail.
const SESSION_KEY = 'lumia_session';
async function saveSession(token, user) {
  await Preferences.set({ key: SESSION_KEY, value: JSON.stringify({ token, user }) });
}
async function readSession() {
  try {
    const { value } = await Preferences.get({ key: SESSION_KEY });
    if (value) { const s = JSON.parse(value); if (s && s.token) return s; }
  } catch (e) { /* unreadable: treat as signed out */ }
  return null;
}
async function clearSession() {
  await Preferences.remove({ key: SESSION_KEY }).catch(() => {});
  await NativeBiometric.deleteCredentials({ server: SERVER }).catch(() => {});
  localStorage.removeItem(BIO_KEY);
  Object.keys(localStorage).filter((k) => k.startsWith('luna_daily_')).forEach((k) => localStorage.removeItem(k));
}

async function bioAvailable() {
  if (!native) return null;
  const r = await NativeBiometric.isAvailable().catch(() => null);
  if (!r || !r.isAvailable) return null;
  if (r.biometryType === BiometryType.FACE_ID || r.biometryType === BiometryType.FACE_AUTHENTICATION) return 'cara';
  if (r.biometryType === BiometryType.TOUCH_ID || r.biometryType === BiometryType.FINGERPRINT) return 'huella';
  return 'huella o tu cara';
}
async function verify() {
  await NativeBiometric.verifyIdentity({
    reason: 'Entra a Lumia Tarot', title: 'Lumia Tarot', subtitle: 'Confirma que eres tú',
    description: 'Usa tu huella o tu cara para abrir tus lecturas', negativeButtonText: 'Cancelar',
  });
}

// ---------- what the screens call (window.LumiaNative)
async function googleClientId() {
  try {
    const c = await rest('app/config');
    if (c && c.google_client_id) { localStorage.setItem('lumia_gcid', c.google_client_id); return c.google_client_id; }
  } catch (e) { /* offline: use the last one we saw */ }
  return localStorage.getItem('lumia_gcid') || '';
}
let googleReady = null;
async function signInGoogle() {
  if (!native) throw new Error('El inicio de sesión con Google funciona en la app del teléfono.');
  const id = await googleClientId();
  if (!id) throw new Error('El inicio de sesión con Google todavía no está activado. Vuelve a intentarlo pronto.');
  if (googleReady !== id) { await SocialLogin.initialize({ google: { webClientId: id, skipAuthOnlyAuthorizationAfterSignIn: true } }); googleReady = id; }
  let res;
  try {
    res = await SocialLogin.login({ provider: 'google', options: {} });
  } catch (e) {
    const why = String((e && (e.message || e.code)) || e || '');
    if (/cancel/i.test(why)) throw new Error('Cancelaste el inicio de sesión con Google.');
    // keep Google's own reason visible so problems can be diagnosed from a screenshot
    throw new Error('No se completó el inicio de sesión con Google. Detalle: ' + why.slice(0, 220));
  }
  const idToken = res && res.result && res.result.idToken;
  if (!idToken) throw new Error('Google no devolvió tu cuenta. Inténtalo de nuevo.');
  const out = await rest('auth/google', { method: 'POST', body: JSON.stringify({ id_token: idToken, device: 'Android' }) });
  try { await saveSession(out.token, out.user); } catch (e) { /* still signed in for this visit */ }
  L.token = out.token; L.user = out.user; L.locked = false;
  return out;
}
async function unlock() {
  await verify();
  const s = await readSession();
  if (!s) throw new Error('no session');
}
async function enableBio() {
  await verify();
  localStorage.setItem(BIO_KEY, '1');
}
async function disableBio() {
  await verify();
  localStorage.removeItem(BIO_KEY);
}
async function logout() {
  try { await rest('auth/logout', { method: 'POST' }); } catch (e) { /* offline: forget it here anyway */ }
  try { await SocialLogin.logout({ provider: 'google' }); } catch (e) { /* not signed in there */ }
  await clearSession();
}
async function deleteAccount() {
  await rest('account/delete', { method: 'POST', body: JSON.stringify({ confirm: 'BORRAR' }) });
  try { await SocialLogin.logout({ provider: 'google' }); } catch (e) { /* ignore */ }
  await clearSession();
}

// ---------- rewarded ads
let adsReady = null;
function initAds() {
  if (!adsReady) {
    adsReady = (async () => {
      await AdMob.initialize({ initializeForTesting: ADS_TESTING });
      // EU/UK consent (Google's UMP form, set up in AdMob → Privacy & messaging)
      let info = await AdMob.requestConsentInfo().catch(() => null);
      if (info && info.isConsentFormAvailable && info.status === AdmobConsentStatus.REQUIRED) {
        info = await AdMob.showConsentForm().catch(() => info);
      }
      return !info || info.canRequestAds !== false;
    })().catch((e) => { adsReady = null; throw e; });
  }
  return adsReady;
}
const adsAvailable = () => native;
/** Shows a rewarded ad and returns the nonce that unlocks one extra reading (POST readings with ad_nonce). */
async function watchAd() {
  if (!native) throw new Error('Los anuncios con recompensa funcionan en la app del teléfono.');
  const start = await rest('ads/start', { method: 'POST' });
  if (start.already_rewarded) return start.nonce; // an ad already watched and not used yet
  const canAsk = await initAds().catch(() => false);
  if (!canAsk) throw new Error('Para ver anuncios necesitamos tu permiso. Puedes cambiarlo en Tu cuenta → Privacidad de anuncios.');
  try {
    await AdMob.prepareRewardVideoAd({
      adId: REWARDED_ID, isTesting: ADS_TESTING,
      ssv: { userId: String((L.user && L.user.id) || ''), customData: start.nonce },
    });
  } catch (e) {
    throw new Error('Ahora mismo no hay anuncios disponibles. Inténtalo de nuevo en unos minutos.');
  }
  let reward = null;
  try { reward = await AdMob.showRewardVideoAd(); } catch (e) { /* closed early or failed to show */ }
  if (!reward || !reward.amount) throw new Error('Para recibir tu lectura extra hay que ver el anuncio hasta el final.');
  await rest('ads/claim', { method: 'POST', body: JSON.stringify({ nonce: start.nonce }) });
  return start.nonce;
}
async function adPrivacyOptions() {
  await initAds().catch(() => false);
  await AdMob.showPrivacyOptionsForm();
}

window.LumiaNative = { watchAd, adsAvailable, adPrivacyOptions, signInGoogle, unlock, bioAvailable, bioEnabled, enableBio, disableBio, logout, deleteAccount, scheduleDailyReminder };

// ---------- daily reminder
const MESSAGES = ['Tu carta del día te espera ✦', 'Respira hondo: hoy tienes una carta nueva.', 'Las cartas tienen algo que contarte hoy.'];
export async function scheduleDailyReminder(hour = 9, minute = 0) {
  if (!native) return false;
  let p = await LocalNotifications.checkPermissions();
  if (p.display !== 'granted') p = await LocalNotifications.requestPermissions();
  if (p.display !== 'granted') return false;
  await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
  await LocalNotifications.schedule({
    notifications: [{
      id: REMINDER_ID, title: 'Lumia Tarot', body: MESSAGES[new Date().getDate() % MESSAGES.length],
      schedule: { on: { hour, minute }, allowWhileIdle: true }, smallIcon: 'ic_stat_lumia', extra: { route: 'carta-del-dia' },
    }],
  });
  return true;
}

// ---------- start: restore the session, then load the screens
async function boot() {
  if (native) {
    try {
      const s = await readSession();
      if (s) {
        if (bioEnabled()) {
          try { await verify(); L.token = s.token; L.user = s.user; } catch (e) { L.locked = true; }
        } else { L.token = s.token; L.user = s.user; }
      }
    } catch (e) { /* no saved session */ }
  }
  if (L.locked && location.pathname !== '/entrar/') history.replaceState({}, '', '/entrar/');
  const sc = document.createElement('script');
  sc.src = '/app.js';
  document.body.appendChild(sc);
  if (native) setTimeout(() => SplashScreen.hide().catch(() => {}), 250);
}
boot();

if (native) {
  StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
  StatusBar.setBackgroundColor({ color: '#0d1210' }).catch(() => {});
  if (!localStorage.getItem('lumia_reminder_asked')) {
    localStorage.setItem('lumia_reminder_asked', '1');
    setTimeout(() => scheduleDailyReminder().catch(() => {}), 5000);
  }
  LocalNotifications.addListener('localNotificationActionPerformed', (a) => {
    const r = a.notification && a.notification.extra && a.notification.extra.route;
    if (r) location.href = '/' + r + '/';
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('.flip, .fan-card, .btn.primary');
    if (t) Haptics.impact({ style: t.classList.contains('btn') ? ImpactStyle.Light : ImpactStyle.Medium }).catch(() => {});
  }, true);
  // links to the website open in the in-app browser
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin === location.origin) return;
    e.preventDefault(); e.stopPropagation();
    Browser.open({ url: url.href, toolbarColor: '#0d1210' }).catch(() => { location.href = url.href; });
  }, true);
}
