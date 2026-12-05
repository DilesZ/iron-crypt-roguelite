const CACHE = 'iron-crypt-shell-v5';
const FILES = [
  './', './index.html', './style.css', './game.js', './manifest.webmanifest', './assets/crypt-icon.svg', './assets/share-card.svg', './assets/share-card.png',
  './assets/actors/skeleton/idle.png', './assets/actors/skeleton/walk-1.png', './assets/actors/skeleton/walk-2.png', './assets/actors/skeleton/walk-3.png', './assets/actors/skeleton/walk-4.png',
  './assets/actors/skeleton/attack-1.png', './assets/actors/skeleton/attack-2.png', './assets/actors/skeleton/attack-3.png',
  './assets/gothic-pack/assets/enemies/gothic-demon-bat.png', './assets/gothic-pack/assets/enemies/gothic-fallen-angel.png', './assets/gothic-pack/assets/enemies/gothic-shadow-specter.png', './assets/gothic-pack/assets/enemies/gothic-gargoyle-awakened.png',
  './assets/gothic-pack/assets/characters/gothic-knight-templar.png', './assets/gothic-pack/assets/buildings/gothic-cathedral-facade.png', './assets/gothic-pack/assets/buildings/gothic-crypt-entrance.png',
  './assets/gothic-pack/assets/environment/gothic-gargoyle.png', './assets/gothic-pack/assets/environment/gothic-iron-candelabra.png', './assets/gothic-pack/assets/environment/gothic-stone-tomb.png', './assets/gothic-pack/assets/tilesets/gothic-stone-floor.png'
];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('iron-crypt-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const cacheKey = new Request(url.origin + url.pathname);
  event.respondWith(caches.match(cacheKey).then(cached => fetch(request).then(response => {
    if (response.ok) caches.open(CACHE).then(cache => cache.put(cacheKey, response.clone()));
    return response;
  }).catch(() => cached || caches.match('./index.html'))));
});
