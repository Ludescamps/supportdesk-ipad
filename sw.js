/* SupportDesk iPad — service worker : garde l'appli disponible hors connexion.
   Il ne met en cache que le code de l'appli, jamais les données (elles restent chiffrées dans IndexedDB). */
'use strict';
const VERSION = '1.0.0';
const CACHE = 'supportdesk-ipad-' + VERSION;
const FILES = [
  './', './index.html', './app.js', './style.css', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './enigma/index.html', './enigma/app.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('supportdesk-ipad-') && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (request.mode === 'navigate') {
      const page = url.pathname.endsWith('/enigma/') || url.pathname.endsWith('/enigma/index.html') ? './enigma/index.html' : './index.html';
      const cached = await cache.match(page);
      if (cached) return cached;
    }
    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(request); }
    catch { return new Response('Hors connexion', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
  })());
});
