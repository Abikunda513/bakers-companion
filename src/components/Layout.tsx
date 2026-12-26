import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { Calculator, CakeSlice, Heart, Settings, ShoppingBasket, WifiOff } from 'lucide-react';
import { useOnline } from '../lib/hooks';
import { useT } from '../i18n';
import { useStore } from '../store/useStore';
import { TimerDock } from './Timers';
import { cn } from './ui';

const NAV = [
  { to: '/', label: 'Home', icon: CakeSlice, end: true },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/shopping', label: 'Shopping', icon: ShoppingBasket },
  { to: '/tools', label: 'Tools', icon: Calculator },
  { to: '/settings', label: 'Settings', icon: Settings },
];

/** App shell: header, page content, floating timers and bottom tab bar. */
export function Layout() {
  const t = useT();
  const online = useOnline();
  const shoppingCount = useStore((s) => s.shopping.length);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-accent focus:p-3 focus:text-accent-ink">
        Skip to content
      </a>
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center gap-3 px-4">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-extrabold">
            <img src="/icon.svg" alt="" className="size-8" />
            Baker’s Companion
          </Link>
          {!online && (
            <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-bold text-muted">
              <WifiOff className="size-3.5" aria-hidden /> {t('Offline')}
            </span>
          )}
        </div>
      </header>

      <main id="main" className="mx-auto max-w-5xl px-4 pt-5 pb-[calc(10rem+env(safe-area-inset-bottom))]">
        <Outlet />
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30">
        <TimerDock className="mx-auto max-w-5xl px-3 pb-2" />
        <nav aria-label="Main" className="bottom-bar border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
          <ul className="mx-auto grid max-w-lg grid-cols-5">
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    cn(
                      'relative flex h-16 flex-col items-center justify-center gap-0.5 text-xs font-semibold transition',
                      isActive ? 'text-accent' : 'text-muted hover:text-ink',
                    )
                  }
                >
                  <Icon className="size-6" aria-hidden />
                  {t(label)}
                  {to === '/shopping' && shoppingCount > 0 && (
                    <span className="absolute top-2 right-[calc(50%-1.25rem)] min-w-5 rounded-full bg-accent px-1 text-center text-[0.7rem] leading-5 font-bold text-accent-ink">
                      {shoppingCount}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
