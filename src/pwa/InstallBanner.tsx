import { Download, Share, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Button, IconButton } from '../components/ui';
import { useInstall } from './install';

/** Dismissible "install the app" banner (custom prompt on Chromium, instructions on iOS). */
export function InstallBanner() {
  const { canPrompt, promptInstall, ios, standalone } = useInstall();
  const dismissed = useStore((s) => s.installDismissed);
  const dismiss = useStore((s) => s.dismissInstall);

  if (standalone || dismissed || (!canPrompt && !ios)) return null;

  return (
    <div className="flex items-center gap-3 rounded-3xl border border-accent/30 bg-accent-soft p-3 pl-4">
      <Download className="size-6 shrink-0 text-accent" aria-hidden />
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-bold">Install Baker’s Companion</p>
        {canPrompt ? (
          <p className="text-muted">Opens full-screen and works offline in your kitchen.</p>
        ) : (
          <p className="text-muted">
            Tap <Share className="inline size-4 align-text-bottom" aria-label="Share" /> then{' '}
            <strong>Add to Home Screen</strong>.
          </p>
        )}
      </div>
      {canPrompt && (
        <Button size="sm" onClick={() => void promptInstall()}>
          Install
        </Button>
      )}
      <IconButton label="Dismiss install banner" onClick={dismiss}>
        <X className="size-5" />
      </IconButton>
    </div>
  );
}
