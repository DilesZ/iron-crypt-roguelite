const CACHE = 'iron-crypt-shell-v7';
const FILES = [
  './', './index.html', './style.css', './game.js', './manifest.webmanifest', './assets/crypt-icon.svg', './assets/share-card.svg', './assets/share-card.png',
  './assets/actors/skeleton/idle.png', './assets/actors/skeleton/walk-1.png', './assets/actors/skeleton/walk-2.png', './assets/actors/skeleton/walk-3.png', './assets/actors/skeleton/walk-4.png',
  './assets/actors/skeleton/attack-1.png', './assets/actors/skeleton/attack-2.png', './assets/actors/skeleton/attack-3.png',
  './assets/gothic-pack/assets/enemies/gothic-demon-bat.png', './assets/gothic-pack/assets/enemies/gothic-bone-revenant.png', './assets/gothic-pack/assets/enemies/gothic-fallen-angel.png', './assets/gothic-pack/assets/enemies/gothic-shadow-specter.png', './assets/gothic-pack/assets/enemies/gothic-gargoyle-awakened.png',
  './assets/gothic-pack/assets/characters/gothic-knight-templar.png', './assets/gothic-pack/assets/characters/gothic-bishop.png', './assets/gothic-pack/assets/characters/gothic-hooded-monk.png', './assets/gothic-pack/assets/characters/gothic-cathedral-keeper.png', './assets/gothic-pack/assets/characters/gothic-choir-boy.png',
  './assets/gothic-pack/assets/buildings/gothic-cathedral-facade.png', './assets/gothic-pack/assets/buildings/gothic-crypt-entrance.png', './assets/gothic-pack/assets/buildings/gothic-stone-altar.png', './assets/gothic-pack/assets/buildings/gothic-flying-buttress.png', './assets/gothic-pack/assets/buildings/gothic-bell-tower.png',
  './assets/gothic-pack/assets/environment/gothic-gargoyle.png', './assets/gothic-pack/assets/environment/gothic-iron-candelabra.png', './assets/gothic-pack/assets/environment/gothic-stone-tomb.png', './assets/gothic-pack/assets/environment/gothic-rose-window.png', './assets/gothic-pack/assets/environment/gothic-pillar.png',
  './assets/gothic-pack/assets/items/gothic-votive-candles.png', './assets/gothic-pack/assets/items/gothic-sacred-book.png', './assets/gothic-pack/assets/items/gothic-rosary.png', './assets/gothic-pack/assets/items/gothic-holy-chalice.png',
  './assets/gothic-pack/assets/tilesets/gothic-stone-floor.png', './assets/gothic-pack/assets/tilesets/gothic-crypt-stone.png', './assets/gothic-pack/assets/tilesets/gothic-nave-carpet.png', './assets/gothic-pack/assets/tilesets/gothic-stained-glass-tile.png', './assets/gothic-pack/assets/tilesets/gothic-checkered-marble.png'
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
