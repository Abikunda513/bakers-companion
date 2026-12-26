/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString()) },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // 'prompt' lets us show a "new version available" toast instead of
      // silently swapping code mid-bake.
      registerType: 'prompt',
      includeAssets: ['favicon.ico', 'icon.svg', 'apple-touch-icon-180x180.png', 'robots.txt'],
      manifest: {
        name: "Baker's Companion",
        short_name: "Baker's",
        description:
          'Step-by-step cake baking with timers, ingredient scaling and unit conversion. Works offline in your kitchen.',
        lang: 'en',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#fbf6ef',
        theme_color: '#7a3e1d',
        categories: ['food', 'lifestyle', 'utilities'],
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        shortcuts: [
          { name: 'Timers', short_name: 'Timers', url: '/tools#timers' },
          { name: 'Shopping list', short_name: 'Shopping', url: '/shopping' },
        ],
      },
      workbox: {
        // Precache the whole app shell (recipes are bundled into the JS, so
        // every built-in recipe works offline after the first visit).
        // Small (480px) photos are precached so every recipe has pictures
        // offline; the large versions are cached on first view (see below).
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest,txt}', 'images/*-sm.webp'],
        // Lets a new version replace old copies that waited for a tap on "Update".
        importScripts: ['sw-takeover.js'],
        globIgnores: ['**/node_modules/**/*', 'sw-takeover.js'],
        navigateFallback: '/index.html',
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            // YouTube video thumbnails (the videos themselves always need internet).
            urlPattern: /^https:\/\/i\.ytimg\.com\/vi\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'video-thumbnails',
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Large reference photos: show the saved copy at once, then refresh it, so a
            // replaced photo (same file name) reaches phones that saved the old one.
            urlPattern: ({ url }) => url.pathname.startsWith('/images/') && !url.pathname.endsWith('-sm.webp'),
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'photos-v2',
              expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            // Optional online recipe ideas from TheMealDB.
            urlPattern: /^https:\/\/www\.themealdb\.com\/api\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'mealdb-api',
              networkTimeoutSeconds: 5,
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 7 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /^https:\/\/www\.themealdb\.com\/images\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'mealdb-images',
              expiration: { maxEntries: 150, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
