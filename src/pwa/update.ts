// Finding and installing new versions of the app.

/** Set once the service worker is registered. */
let registration: ServiceWorkerRegistration | undefined;

export const setRegistration = (r: ServiceWorkerRegistration | undefined) => {
  registration = r;
};

export type UpdateCheck = 'found' | 'latest' | 'unreachable' | 'unsupported';

/** Ask the website for a newer version. 'unreachable' also covers networks that block the address. */
export async function checkForUpdate(): Promise<UpdateCheck> {
  if (!registration) return 'unsupported';
  try {
    await registration.update();
  } catch {
    return 'unreachable';
  }
  return registration.installing || registration.waiting ? 'found' : 'latest';
}

/** Never reload under someone who is baking, timing or typing. */
export function safeToReload(state: { path: string; timersActive: boolean; typing: boolean }): boolean {
  return !/\/bake\/?$/.test(state.path) && !state.timersActive && !state.typing;
}
