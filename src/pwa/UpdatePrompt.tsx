import { useEffect } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { RefreshCw, WifiOff, X } from 'lucide-react';
import { useT } from '../i18n';
import { useStore } from '../store/useStore';
import { checkForUpdate, safeToReload, setRegistration } from './update';

/**
 * Installs new versions by itself when nothing would be interrupted. While baking,
 * timing or typing it shows a toast instead. Also says when the app is ready offline.
 */
export function UpdatePrompt() {
  const t = useT();
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      setRegistration(registration);
    },
  });

  // Look for a new version when the app is opened again or gets internet back, and hourly.
  // (Phones keep an installed app in the background for days without reloading it.)
  useEffect(() => {
    const check = () => {
      if (document.visibilityState === 'visible') void checkForUpdate();
    };
    document.addEventListener('visibilitychange', check);
    window.addEventListener('online', check);
    const id = window.setInterval(check, 60 * 60 * 1000);
    // Older versions kept replaced photos here for a year.
    if ('caches' in window) {
      void caches.delete('photos-lg');
      // Tells public/sw-takeover.js that this version installs updates by itself.
      void caches.open('app-updates-itself');
    }
    return () => {
      document.removeEventListener('visibilitychange', check);
      window.removeEventListener('online', check);
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (!needRefresh) return;
    const typing = document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement;
    const timersActive = useStore.getState().timers.length > 0;
    if (safeToReload({ path: window.location.pathname, timersActive, typing })) void updateServiceWorker(true);
  }, [needRefresh, updateServiceWorker]);

  if (!needRefresh && !offlineReady) return null;
  const close = () => {
    setNeedRefresh(false);
    setOfflineReady(false);
  };

  return (
    <div
      role="status"
      className="fixed inset-x-3 top-3 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-ink p-3 pl-4 text-bg shadow-xl"
    >
      {needRefresh ? <RefreshCw className="size-5 shrink-0" aria-hidden /> : <WifiOff className="size-5 shrink-0" aria-hidden />}
      <p className="flex-1 text-sm font-semibold">
        {t(needRefresh ? 'A new version is available.' : 'Ready to work offline.')}
      </p>
      {needRefresh && (
        <button
          type="button"
          onClick={() => void updateServiceWorker(true)}
          className="h-9 rounded-xl bg-accent px-3 text-sm font-bold text-accent-ink"
        >
          {t('Update')}
        </button>
      )}
      <button type="button" aria-label="Close" onClick={close} className="inline-flex size-9 items-center justify-center rounded-xl hover:bg-bg/15">
        <X className="size-5" />
      </button>
    </div>
  );
}
