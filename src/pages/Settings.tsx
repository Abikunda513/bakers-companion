import { useState, type ReactNode } from 'react';
import { Bell, Download, ExternalLink, Share } from 'lucide-react';
import { useStore, type Settings as SettingsT } from '../store/useStore';
import { notificationsSupported } from '../lib/alarm';
import { useInstall } from '../pwa/install';
import { checkForUpdate, type UpdateCheck } from '../pwa/update';
import { RECIPES } from '../data/recipes';
import { PHOTOS } from '../data/photos';
import { useT } from '../i18n';
import { Button, Card, SectionTitle, Segmented, Switch } from '../components/ui';

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-2">
      <span className="font-semibold">{label}</span>
      {children}
    </div>
  );
}

const UPDATE_MESSAGE: Record<UpdateCheck | 'checking', string> = {
  checking: 'Checking…',
  found: 'New version found. It installs by itself in a moment.',
  latest: 'You have the newest version.',
  unreachable: 'Could not reach the app’s website. Your network may be blocking it, so try another network.',
  unsupported: 'Updates are not available in this browser. Reload the page instead.',
};

function AppVersion() {
  const t = useT();
  const [status, setStatus] = useState<UpdateCheck | 'checking' | null>(null);
  const check = async () => {
    setStatus('checking');
    setStatus(await checkForUpdate());
  };
  return (
    <Card>
      <SectionTitle>{t('App version')}</SectionTitle>
      <p className="mb-3 text-sm text-muted">
        {t('{n} recipes · updated {date}', { n: RECIPES.length, date: __BUILD_DATE__.slice(0, 10) })}
      </p>
      <Button variant="secondary" size="sm" disabled={status === 'checking'} onClick={() => void check()}>
        {t('Check for updates')}
      </Button>
      {status && (
        <p role="status" className="mt-3 text-sm font-semibold">
          {t(UPDATE_MESSAGE[status])}
        </p>
      )}
    </Card>
  );
}

export default function Settings() {
  const t = useT();
  const settings = useStore((s) => s.settings);
  const setSettings = useStore((s) => s.setSettings);
  const resetAll = useStore((s) => s.resetAll);
  const { canPrompt, promptInstall, ios, standalone } = useInstall();
  const [permission, setPermission] = useState(() =>
    notificationsSupported() ? Notification.permission : 'unsupported',
  );
  const [confirmReset, setConfirmReset] = useState(false);
  const set = <K extends keyof SettingsT>(key: K) => (value: SettingsT[K]) => setSettings({ [key]: value } as Partial<SettingsT>);

  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-extrabold">{t('Settings')}</h1>

      <Card>
        <SectionTitle>{t('Language')} · Ururimi</SectionTitle>
        <Segmented
          label="Language"
          value={settings.lang}
          onChange={set('lang')}
          options={[
            { value: 'en', label: 'English' },
            { value: 'rw', label: 'Ikinyarwanda' },
          ]}
        />
        <p className="mt-2 text-sm text-muted">
          Ikinyarwanda: buttons, headings, ingredient names and units (igikombe, ikiyiko kinini, ikiyiko gito). Step
          instructions stay in English. Recipes with a Kinyarwanda video show it first.
        </p>
      </Card>

      <Card>
        <SectionTitle>{t('Units')}</SectionTitle>
        <Row label={t('Measure ingredients in')}>
          <Segmented
            label="Measure ingredients in"
            value={settings.measure}
            onChange={set('measure')}
            options={[
              { value: 'cups', label: t('Cups & spoons') },
              { value: 'grams', label: t('Grams') },
              { value: 'ounces', label: t('Ounces') },
            ]}
          />
        </Row>
        <p className="-mt-1 mb-2 text-sm text-muted">
          Cups & spoons uses cups for bigger amounts, tablespoons or teaspoons for small ones, and counts for eggs, with
          the gram weight shown small underneath.
        </p>
        <Row label="Temperature">
          <Segmented
            label="Temperature"
            value={settings.temp}
            onChange={set('temp')}
            options={[
              { value: 'C', label: '°C' },
              { value: 'F', label: '°F' },
            ]}
          />
        </Row>
        <Row label="Pan sizes">
          <Segmented
            label="Pan sizes"
            value={settings.length}
            onChange={set('length')}
            options={[
              { value: 'cm', label: 'cm' },
              { value: 'in', label: 'inches' },
            ]}
          />
        </Row>
        <Switch
          label="Also show every unit under each ingredient"
          description="Scale (grams), cups, tablespoons, teaspoons and ounces, plus spoon pictures for small amounts like 2 tsp = ⅔ tbsp."
          checked={settings.showAllUnits}
          onChange={set('showAllUnits')}
        />
        <Switch
          label="I have a fan (convection) oven"
          description="Shows the fan temperature (20°C / about 25°F lower) on recipe pages."
          checked={settings.fanOven}
          onChange={set('fanOven')}
        />
        <p className="mt-2 text-sm text-muted">
          Grams are the most precise. Cup conversions use a weight chart for each ingredient.
        </p>
      </Card>

      <Card>
        <SectionTitle>Kitchen display</SectionTitle>
        <Row label="Theme">
          <Segmented
            label="Theme"
            value={settings.theme}
            onChange={set('theme')}
            options={[
              { value: 'system', label: 'Auto' },
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]}
          />
        </Row>
        <Row label="Text size">
          <Segmented
            label="Text size"
            value={settings.textSize}
            onChange={set('textSize')}
            options={[
              { value: 'normal', label: 'A' },
              { value: 'large', label: <span className="text-lg">A</span> },
              { value: 'xlarge', label: <span className="text-xl">A</span> },
            ]}
          />
        </Row>
        <Switch
          label="Keep screen awake"
          description="While in Baking Mode or while a timer is running."
          checked={settings.keepAwake}
          onChange={set('keepAwake')}
        />
      </Card>

      <Card>
        <SectionTitle>Timer alerts</SectionTitle>
        <Switch label="Sound" description="A chime that repeats until you dismiss it." checked={settings.sound} onChange={set('sound')} />
        <Switch label="Vibrate" description="On phones that support it." checked={settings.vibrate} onChange={set('vibrate')} />
        <Row label="Notifications when the app is in the background">
          {permission === 'granted' ? (
            <span className="font-semibold text-ok">On</span>
          ) : permission === 'denied' ? (
            <span className="text-sm text-muted">Blocked in browser settings</span>
          ) : permission === 'unsupported' ? (
            <span className="text-sm text-muted">{ios && !standalone ? 'Install the app first' : 'Not supported'}</span>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => void Notification.requestPermission().then(setPermission)}>
              <Bell className="size-4" aria-hidden /> Allow
            </Button>
          )}
        </Row>
        <p className="text-sm text-muted">
          Phones may pause web apps when the screen is locked, so keep Baking Mode open for reliable alarms.
        </p>
      </Card>

      <Card>
        <SectionTitle>App</SectionTitle>
        {standalone ? (
          <p className="text-ok font-semibold">Installed. You’re running the app version.</p>
        ) : canPrompt ? (
          <Button onClick={() => void promptInstall()}>
            <Download className="size-5" aria-hidden /> Install Baker’s Companion
          </Button>
        ) : ios ? (
          <p>
            To install on iPhone or iPad: tap <Share className="inline size-4" aria-label="Share" /> in Safari, then{' '}
            <strong>Add to Home Screen</strong>.
          </p>
        ) : (
          <p className="text-muted">Use your browser’s menu and choose “Install app” or “Add to Home screen”.</p>
        )}

        <div className="mt-5 border-t border-line pt-4">
          <p className="mb-2 text-sm text-muted">
            Favorites, pantry, shopping list and timers are stored only on this device.
          </p>
          {confirmReset ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">Erase all saved data on this device?</span>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  resetAll();
                  setConfirmReset(false);
                }}
              >
                Yes, erase
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>
                Cancel
              </Button>
            </div>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => setConfirmReset(true)}>
              Reset all data
            </Button>
          )}
        </div>
      </Card>

      <AppVersion />

      <Card>
        <SectionTitle>About</SectionTitle>
        <p className="text-sm text-muted">
          Baker’s Companion v1.0. Built with React, Vite, Tailwind CSS, Workbox (vite-plugin-pwa), Zustand, idb-keyval,
          Fuse.js and Lucide icons. Online recipe ideas come from{' '}
          <a href="https://www.themealdb.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 font-semibold text-accent underline">
            TheMealDB <ExternalLink className="size-3" aria-hidden />
          </a>
          . Ingredient weights follow standard published baking weight charts. Video guides are made by their
          creators on YouTube and play through YouTube’s privacy-enhanced player only when you tap them.
        </p>
      </Card>

      <Card>
        <SectionTitle>Photo credits</SectionTitle>
        <p className="mb-3 text-sm text-muted">
          Reference photos come from Unsplash and Wikimedia Commons and are used under the licences shown. Each one was cropped and
          resized for the app. Your own photos never leave this device.
        </p>
        <ul className="space-y-1.5 text-sm">
          {Object.values(PHOTOS).map((p) => (
            <li key={p.id}>
              <a href={p.source} target="_blank" rel="noreferrer" className="font-semibold underline decoration-dotted">
                {p.title}
              </a>{' '}
              by {p.author},{' '}
              {p.licenseUrl ? (
                <a href={p.licenseUrl} target="_blank" rel="noreferrer" className="underline decoration-dotted">
                  {p.license}
                </a>
              ) : (
                p.license
              )}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
