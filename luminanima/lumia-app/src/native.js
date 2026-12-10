// Native extras for the Android/iOS app: daily reminder, haptics on card flips, status bar.
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { Browser } from '@capacitor/browser';

const native = Capacitor.isNativePlatform();
const REMINDER_ID = 9001;
const MESSAGES = [
  'Tu carta del día te espera ✦',
  'Respira hondo: hoy tienes una carta nueva.',
  'Las cartas tienen algo que contarte hoy.',
];

export async function scheduleDailyReminder(hour = 9, minute = 0) {
  if (!native) return false;
  let p = await LocalNotifications.checkPermissions();
  if (p.display !== 'granted') p = await LocalNotifications.requestPermissions();
  if (p.display !== 'granted') return false;
  await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
  await LocalNotifications.schedule({
    notifications: [{
      id: REMINDER_ID,
      title: 'Lumia Tarot',
      body: MESSAGES[new Date().getDate() % MESSAGES.length],
      schedule: { on: { hour, minute }, allowWhileIdle: true },
      smallIcon: 'ic_stat_lumia',
      extra: { route: 'carta-del-dia' },
    }],
  });
  try { localStorage.setItem('lumia_reminder', JSON.stringify({ hour, minute })); } catch (e) { /* ignore */ }
  return true;
}

if (native) {
  StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
  StatusBar.setBackgroundColor({ color: '#0d1210' }).catch(() => {});
  window.addEventListener('load', () => setTimeout(() => SplashScreen.hide().catch(() => {}), 300));

  // first launch: ask once for the daily reminder (9:00)
  if (!localStorage.getItem('lumia_reminder_asked')) {
    localStorage.setItem('lumia_reminder_asked', '1');
    setTimeout(() => scheduleDailyReminder().catch(() => {}), 4000);
  }
  // tapping the reminder opens the card of the day
  LocalNotifications.addListener('localNotificationActionPerformed', (a) => {
    const r = a.notification && a.notification.extra && a.notification.extra.route;
    if (r) location.href = '/' + r + '/';
  });

  // a soft tap when a card turns, a light one on buttons
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('.flip, .fan-card, .btn.primary');
    if (!t) return;
    Haptics.impact({ style: t.classList.contains('btn') ? ImpactStyle.Light : ImpactStyle.Medium }).catch(() => {});
  }, true);

  // links to the website open in the in-app browser, not inside the app
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin === location.origin) return;
    e.preventDefault();
    e.stopPropagation();
    Browser.open({ url: url.href, toolbarColor: '#0d1210' }).catch(() => { location.href = url.href; });
  }, true);
}
