// Timer alerts: a synthesized chime (no audio file needed), vibration and a
// system notification. Browsers only allow audio after a user gesture, so
// call unlockAudio() from a click handler (e.g. when starting a timer).

let ctx: AudioContext | null = null;

type WindowWithWebkit = Window & { webkitAudioContext?: typeof AudioContext };

export function unlockAudio(): void {
  try {
    if (!ctx) {
      const Ctor = window.AudioContext ?? (window as WindowWithWebkit).webkitAudioContext;
      if (!Ctor) return;
      ctx = new Ctor();
    }
    if (ctx.state === 'suspended') void ctx.resume();
  } catch {
    /* audio unavailable */
  }
}

/** Three rising beeps. */
export function chime(): void {
  unlockAudio();
  const c = ctx;
  if (!c) return;
  const t0 = c.currentTime + 0.02;
  [0, 0.28, 0.56].forEach((offset, i) => {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'sine';
    osc.frequency.value = [880, 1100, 1320][i];
    const start = t0 + offset;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.5, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
    osc.connect(gain).connect(c.destination);
    osc.start(start);
    osc.stop(start + 0.26);
  });
}

export function buzz(): void {
  try {
    navigator.vibrate?.([300, 150, 300, 150, 600]);
  } catch {
    /* not supported */
  }
}

export function notificationsSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

/** Shows a system notification if permission was granted. */
export async function notify(title: string, body: string): Promise<void> {
  if (!notificationsSupported() || Notification.permission !== 'granted') return;
  try {
    // Android Chrome only allows notifications via the service worker.
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) {
      await reg.showNotification(title, {
        body,
        icon: '/pwa-192x192.png',
        badge: '/pwa-64x64.png',
        tag: 'bakers-timer',
        requireInteraction: true,
      });
    } else {
      new Notification(title, { body, icon: '/pwa-192x192.png' });
    }
  } catch {
    /* ignore */
  }
}
