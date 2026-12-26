import { describe, expect, it, vi } from 'vitest';
import source from '../../public/sw-takeover.js?raw';
import promptSource from './UpdatePrompt.tsx?raw';

/** Runs the service worker script against a stand-in browser and returns what it did. */
async function update({ active = true, marker = false, paths = ['/'] }) {
  const handlers: Record<string, (e: { waitUntil: (p: Promise<unknown>) => void }) => void> = {};
  const clients = paths.map((p) => ({ url: `https://app.test${p}`, navigate: vi.fn(async () => null) }));
  const self = {
    registration: { active: active ? {} : null },
    caches: { has: async (name: string) => marker && name === 'app-updates-itself' },
    clients: { matchAll: async () => clients },
    skipWaiting: vi.fn(async () => undefined),
    addEventListener: (name: string, fn: (typeof handlers)[string]) => (handlers[name] = fn),
  };
  new Function('self', source)(self);
  for (const name of ['install', 'activate']) {
    const work: Promise<unknown>[] = [];
    handlers[name]({ waitUntil: (p) => work.push(p) });
    await Promise.all(work);
  }
  return { tookOver: self.skipWaiting.mock.calls.length > 0, reloaded: clients.map((c) => c.navigate.mock.calls.length > 0) };
}

describe('replacing old copies of the app', () => {
  it('takes over from an old version and reloads its pages', async () => {
    expect(await update({ paths: ['/', '/cake/chapati'] })).toEqual({ tookOver: true, reloaded: [true, true] });
  });

  it('never interrupts baking', async () => {
    expect(await update({ paths: ['/cake/chapati/bake?step=2'] })).toEqual({ tookOver: false, reloaded: [false] });
  });

  it('leaves first visits and versions that update themselves alone', async () => {
    expect((await update({ active: false })).tookOver).toBe(false);
    expect((await update({ marker: true })).tookOver).toBe(false);
  });

  it('uses the same marker name as the app', () => {
    expect(promptSource).toContain("'app-updates-itself'");
  });
});
