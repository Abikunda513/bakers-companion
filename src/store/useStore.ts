// App state, persisted to IndexedDB (via idb-keyval) so favorites, pantry,
// shopping list, timers and progress survive reloads and work offline.

import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import { del, get, set as idbSet } from 'idb-keyval';
import type { TimerKind } from '../types';
import type { Lang, LenUnit, Measure, TempUnit } from '../lib/units';
import type { Scale } from '../lib/scale';
import type { OnlineRecipe } from '../lib/mealdb';

export interface Settings {
  measure: Measure;
  temp: TempUnit;
  length: LenUnit;
  theme: 'system' | 'light' | 'dark';
  textSize: 'normal' | 'large' | 'xlarge';
  keepAwake: boolean;
  sound: boolean;
  vibrate: boolean;
  fanOven: boolean;
  /** Show every unit (scale, cups, tbsp, tsp, oz) under each ingredient. */
  showAllUnits: boolean;
  /** App language for buttons, headings, ingredient names and units. */
  lang: Lang;
}

export interface Timer {
  id: string;
  label: string;
  kind: TimerKind;
  recipeId?: string;
  durationMs: number;
  /** Absolute end time while running. Using a timestamp (not a countdown) keeps timers accurate even if the tab sleeps. */
  endAt: number | null;
  remainingMs: number;
  status: 'running' | 'paused' | 'done';
  doneAt?: number;
}

export interface ShoppingEntry {
  recipeId: string;
  factor: number;
}

export interface SavedOnline extends OnlineRecipe {
  savedAt: number;
}

interface Data {
  settings: Settings;
  favorites: string[];
  /** Pantry keys (see pantryKey) the user already has. */
  pantry: Record<string, boolean>;
  shopping: ShoppingEntry[];
  /** Shopping keys ticked off as bought. */
  bought: Record<string, boolean>;
  scales: Record<string, Scale>;
  progress: Record<string, { step: number; updatedAt: number }>;
  timers: Timer[];
  savedOnline: Record<string, SavedOnline>;
  installDismissed: boolean;
}

interface Actions {
  setSettings: (patch: Partial<Settings>) => void;
  toggleFavorite: (id: string) => void;
  togglePantry: (key: string) => void;
  setPantry: (keys: string[], have: boolean) => void;
  setScale: (recipeId: string, scale: Scale) => void;
  setProgress: (recipeId: string, step: number) => void;
  clearProgress: (recipeId: string) => void;
  addToShopping: (recipeId: string, factor: number) => void;
  removeFromShopping: (recipeId: string) => void;
  toggleBought: (key: string) => void;
  clearBought: () => void;
  clearShopping: () => void;
  addTimer: (t: { label: string; minutes: number; kind?: TimerKind; recipeId?: string }) => string;
  pauseTimer: (id: string) => void;
  resumeTimer: (id: string) => void;
  restartTimer: (id: string) => void;
  addTime: (id: string, ms: number) => void;
  removeTimer: (id: string) => void;
  markDone: (ids: string[]) => void;
  saveOnline: (r: OnlineRecipe) => void;
  unsaveOnline: (id: string) => void;
  dismissInstall: () => void;
  resetAll: () => void;
}

export type State = Data & Actions;

export const DEFAULT_SETTINGS: Settings = {
  // Kitchen measures by default: cups for big amounts, spoons for small ones.
  measure: 'cups',
  temp: 'C',
  length: 'cm',
  theme: 'system',
  textSize: 'normal',
  keepAwake: true,
  sound: true,
  vibrate: true,
  fanOven: false,
  showAllUnits: false,
  lang: 'en',
};

const initialData: Data = {
  settings: DEFAULT_SETTINGS,
  favorites: [],
  pantry: {},
  shopping: [],
  bought: {},
  scales: {},
  progress: {},
  timers: [],
  savedOnline: {},
  installDismissed: false,
};

// IndexedDB storage with graceful fallbacks (private modes can block IDB).
const memory = new Map<string, string>();

// Loading saved state from IndexedDB is asynchronous. Anything that changes
// state before it finishes (e.g. Baking Mode saving progress on a direct page
// load) must not be written yet, or it would overwrite the saved settings
// with defaults. Writes are held until hydration completes, then the merged
// state is saved once (see onRehydrateStorage below).
let hydrated = false;
const storage: StateStorage = {
  async getItem(name) {
    try {
      return (await get<string>(name)) ?? null;
    } catch {
      try {
        return localStorage.getItem(name);
      } catch {
        return memory.get(name) ?? null;
      }
    }
  },
  async setItem(name, value) {
    if (!hydrated) return;
    try {
      await idbSet(name, value);
    } catch {
      try {
        localStorage.setItem(name, value);
      } catch {
        memory.set(name, value);
      }
    }
  },
  async removeItem(name) {
    try {
      await del(name);
    } catch {
      try {
        localStorage.removeItem(name);
      } catch {
        memory.delete(name);
      }
    }
  },
};

const uid = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);

export const useStore = create<State>()(
  persist(
    (set) => {
      const mapTimer = (id: string, fn: (t: Timer) => Timer) =>
        set((s) => ({ timers: s.timers.map((t) => (t.id === id ? fn(t) : t)) }));

      return {
        ...initialData,

        setSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),

        toggleFavorite: (id) =>
          set((s) => ({
            favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
          })),

        togglePantry: (key) =>
          set((s) => {
            const pantry = { ...s.pantry };
            if (pantry[key]) delete pantry[key];
            else pantry[key] = true;
            return { pantry };
          }),

        setPantry: (keys, have) =>
          set((s) => {
            const pantry = { ...s.pantry };
            for (const k of keys) {
              if (have) pantry[k] = true;
              else delete pantry[k];
            }
            return { pantry };
          }),

        setScale: (recipeId, scale) => set((s) => ({ scales: { ...s.scales, [recipeId]: scale } })),

        setProgress: (recipeId, step) =>
          set((s) => ({ progress: { ...s.progress, [recipeId]: { step, updatedAt: Date.now() } } })),

        clearProgress: (recipeId) =>
          set((s) => {
            const progress = { ...s.progress };
            delete progress[recipeId];
            return { progress };
          }),

        addToShopping: (recipeId, factor) =>
          set((s) => ({ shopping: [...s.shopping.filter((e) => e.recipeId !== recipeId), { recipeId, factor }] })),

        removeFromShopping: (recipeId) =>
          set((s) => ({ shopping: s.shopping.filter((e) => e.recipeId !== recipeId) })),

        toggleBought: (key) =>
          set((s) => {
            const bought = { ...s.bought };
            if (bought[key]) delete bought[key];
            else bought[key] = true;
            return { bought };
          }),

        clearBought: () => set({ bought: {} }),
        clearShopping: () => set({ shopping: [], bought: {} }),

        addTimer: ({ label, minutes, kind = 'other', recipeId }) => {
          const id = uid();
          const durationMs = Math.round(minutes * 60_000);
          set((s) => ({
            timers: [
              ...s.timers,
              { id, label, kind, recipeId, durationMs, endAt: Date.now() + durationMs, remainingMs: durationMs, status: 'running' },
            ],
          }));
          return id;
        },

        pauseTimer: (id) =>
          mapTimer(id, (t) =>
            t.status === 'running' && t.endAt
              ? { ...t, status: 'paused', remainingMs: Math.max(0, t.endAt - Date.now()), endAt: null }
              : t,
          ),

        resumeTimer: (id) =>
          mapTimer(id, (t) => (t.status === 'paused' ? { ...t, status: 'running', endAt: Date.now() + t.remainingMs } : t)),

        restartTimer: (id) =>
          mapTimer(id, (t) => ({
            ...t,
            status: 'running',
            endAt: Date.now() + t.durationMs,
            remainingMs: t.durationMs,
            doneAt: undefined,
          })),

        addTime: (id, ms) =>
          mapTimer(id, (t) => {
            if (t.status === 'running' && t.endAt) return { ...t, endAt: t.endAt + ms, durationMs: t.durationMs + ms };
            if (t.status === 'paused') return { ...t, remainingMs: t.remainingMs + ms, durationMs: t.durationMs + ms };
            // Done: "+1 min" starts a fresh short countdown.
            return { ...t, status: 'running', endAt: Date.now() + ms, remainingMs: ms, durationMs: ms, doneAt: undefined };
          }),

        removeTimer: (id) => set((s) => ({ timers: s.timers.filter((t) => t.id !== id) })),

        markDone: (ids) =>
          set((s) => ({
            timers: s.timers.map((t) =>
              ids.includes(t.id) ? { ...t, status: 'done', endAt: null, remainingMs: 0, doneAt: Date.now() } : t,
            ),
          })),

        saveOnline: (r) => set((s) => ({ savedOnline: { ...s.savedOnline, [r.id]: { ...r, savedAt: Date.now() } } })),

        unsaveOnline: (id) =>
          set((s) => {
            const savedOnline = { ...s.savedOnline };
            delete savedOnline[id];
            return { savedOnline };
          }),

        dismissInstall: () => set({ installDismissed: true }),

        resetAll: () => set({ ...initialData }),
      };
    },
    {
      name: 'bakers-companion',
      version: 2,
      // v2: switch existing installs to cups & spoons with "All units" off.
      migrate: (persisted, version) => {
        const p = (persisted ?? {}) as Partial<Data>;
        if (version < 2 && p.settings) {
          p.settings = { ...p.settings, measure: 'cups', showAllUnits: false };
        }
        return p as State;
      },
      storage: createJSONStorage(() => storage),
      partialize: (s): Data => ({
        settings: s.settings,
        favorites: s.favorites,
        pantry: s.pantry,
        shopping: s.shopping,
        bought: s.bought,
        scales: s.scales,
        progress: s.progress,
        timers: s.timers,
        savedOnline: s.savedOnline,
        installDismissed: s.installDismissed,
      }),
      // Once saved state is loaded, allow writes and save the merged state
      // (including anything changed while loading).
      onRehydrateStorage: () => () => {
        hydrated = true;
        queueMicrotask(() => useStore.setState({}));
      },
      // Merge settings field-by-field so new settings get defaults after an update.
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<Data>;
        return { ...current, ...p, settings: { ...current.settings, ...p.settings } };
      },
    },
  ),
);

/** Remaining milliseconds for a timer at time `now`. */
export function timerRemaining(t: Timer, now: number): number {
  if (t.status === 'running' && t.endAt) return Math.max(0, t.endAt - now);
  if (t.status === 'paused') return t.remainingMs;
  return 0;
}
