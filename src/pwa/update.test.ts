import { describe, expect, it } from 'vitest';
import { checkForUpdate, safeToReload, setRegistration } from './update';

const idle = { path: '/', timersActive: false, typing: false };
const reg = (r: object) => setRegistration(r as ServiceWorkerRegistration);

describe('app updates', () => {
  it('installs by itself only when nothing would be interrupted', () => {
    expect(safeToReload(idle)).toBe(true);
    expect(safeToReload({ ...idle, path: '/cake/chapati' })).toBe(true);
    expect(safeToReload({ ...idle, path: '/cake/chapati/bake' })).toBe(false);
    expect(safeToReload({ ...idle, timersActive: true })).toBe(false);
    expect(safeToReload({ ...idle, typing: true })).toBe(false);
  });

  it('reports what the check found', async () => {
    expect(await checkForUpdate()).toBe('unsupported');
    reg({ update: async () => undefined, waiting: null, installing: null });
    expect(await checkForUpdate()).toBe('latest');
    reg({ update: async () => undefined, waiting: {}, installing: null });
    expect(await checkForUpdate()).toBe('found');
    reg({ update: async () => Promise.reject(new TypeError('Failed to fetch')) });
    expect(await checkForUpdate()).toBe('unreachable');
  });
});
