// Service worker TestVMA — incrémenter VERSION à chaque modification (format JJ/MM/AAAA-N)
const VERSION = '06/12/2026-2';
const CACHE = 'testvma-' + VERSION;
const MAIN = './testVMA.html';
const SHELL = ['./', MAIN, './index.html', './manifest.webmanifest', './version.json',
  './vendor/xlsx.full.min.js', './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-512-maskable.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u =>
    fetch(new Request(u, { cache: 'reload' })).then(r => r.ok && c.put(u, r)).catch(() => {})
  ))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('testvma-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // autres origines (Google Sheets…) : non interceptées

  // Page / version : réseau d'abord (dernière version à l'ouverture), cache si hors ligne
  if (req.mode === 'navigate' || url.pathname.endsWith('/version.json') || url.pathname.endsWith('.html')) {
    e.respondWith(fetch(req, { cache: 'no-store' }).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match(MAIN))));
    return;
  }

  // Reste : stale-while-revalidate
  e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  })));
});
