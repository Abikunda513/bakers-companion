import { useRegisterSW } from 'virtual:pwa-register/react';
import { RefreshCw, WifiOff, X } from 'lucide-react';

/** Toast for "ready to work offline" and "new version available". */
export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      // Check for updates every hour while the app is open.
      if (registration) window.setInterval(() => void registration.update(), 60 * 60 * 1000);
    },
  });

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
        {needRefresh ? 'A new version is available.' : 'Ready to work offline.'}
      </p>
      {needRefresh && (
        <button
          type="button"
          onClick={() => void updateServiceWorker(true)}
          className="h-9 rounded-xl bg-accent px-3 text-sm font-bold text-accent-ink"
        >
          Update
        </button>
      )}
      <button type="button" aria-label="Close" onClick={close} className="inline-flex size-9 items-center justify-center rounded-xl hover:bg-bg/15">
        <X className="size-5" />
      </button>
    </div>
  );
}
