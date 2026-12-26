// Runs inside the service worker (see workbox.importScripts in vite.config.ts).
//
// Older versions of the app only changed when someone tapped "Update", so phones could
// stay on an old design for weeks. This lets a new version replace such an old copy by
// itself. Versions that update themselves leave the marker cache below (see
// src/pwa/UpdatePrompt.tsx) and are left alone, because they know about running timers.
(() => {
  const MARKER = 'app-updates-itself';
  let takingOver = false;

  const pages = () => self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  const isBaking = (client) => /\/bake\/?$/.test(new URL(client.url).pathname);

  self.addEventListener('install', (event) => {
    event.waitUntil(
      (async () => {
        if (!self.registration.active) return; // First visit: nothing to replace.
        if (await self.caches.has(MARKER)) return;
        // Never swap the app under someone who is baking: they still get the "Update" message.
        if ((await pages()).some(isBaking)) return;
        takingOver = true;
        await self.skipWaiting();
      })(),
    );
  });

  self.addEventListener('activate', (event) => {
    if (!takingOver) return;
    event.waitUntil(
      (async () => {
        for (const client of await pages()) {
          // Not awaited: the reload itself waits for this event to finish.
          if (!isBaking(client)) client.navigate(client.url).catch(() => undefined);
        }
      })(),
    );
  });
})();
