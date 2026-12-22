import { useEffect } from 'react';
import { useStore } from '../store/useStore';

const FONT_SIZE = { normal: '100%', large: '112.5%', xlarge: '125%' } as const;

/** Applies theme and text size to <html>, mirrored to localStorage for a flash-free next load. */
export function useApplySettings(): void {
  const theme = useStore((s) => s.settings.theme);
  const textSize = useStore((s) => s.settings.textSize);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', dark);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#17110c' : '#fbf6ef');
    };
    apply();
    try {
      localStorage.setItem('bc-theme', theme);
    } catch {
      /* storage blocked */
    }
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.fontSize = FONT_SIZE[textSize];
    try {
      localStorage.setItem('bc-text', textSize);
    } catch {
      /* storage blocked */
    }
  }, [textSize]);
}
