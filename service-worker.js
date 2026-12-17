const CACHE = 'gillog-v3';
// Everything the screens draw, so the app works offline from the first install (about 11 MB).
const SHELL = ['./', './index.html', './manifest.json', './orb.js', './icon-192.png', './icon-512.png',
  './cloudmask.png', './colors/amber_burst.png', './colors/amber_marble.png', './colors/amber_o2back.png',
  './colors/amber_o2energy.png', './colors/amber_o2front.png', './colors/amethyst_burst.png',
  './colors/amethyst_marble.png', './colors/amethyst_o2back.png', './colors/amethyst_o2energy.png',
  './colors/amethyst_o2front.png', './colors/big_amber.png', './colors/big_amethyst.png',
  './colors/big_emerald.png', './colors/big_pearl.png', './colors/big_ruby.png', './colors/big_sapphire.png',
  './colors/blank.png', './colors/m_amber.png', './colors/m_amethyst.png', './colors/m_emerald.png',
  './colors/m_pearl.png', './colors/m_ruby.png', './colors/m_sapphire.png', './colors/pearl_bright.png',
  './colors/pearl_burst.png', './colors/pearl_marble.png', './colors/ruby_burst.png',
  './colors/ruby_marble.png', './colors/ruby_o2back.png', './colors/ruby_o2energy.png',
  './colors/ruby_o2front.png', './colors/sapphire_burst.png', './colors/sapphire_marble.png',
  './colors/sapphire_o2back.png', './colors/sapphire_o2energy.png', './colors/sapphire_o2front.png',
  './map_parchment.jpg', './marble.png', './meadow_day_shade.jpg', './meadow_day_sun.jpg',
  './meadow_dusk.jpg', './mist.png', './mood/cloudy.svg', './mood/foggy.svg', './mood/rainy.svg',
  './mood/stormy.svg', './mood/sunny.svg', './o2back.png', './o2energy.png', './o2front.png', './orb3.png',
  './ped_ground.png', './ped_num0.png', './ped_num1.png', './ped_num2.png', './ped_num3.png',
  './ped_num4.png', './ped_num5.png', './ped_side.png', './ped_top.png', './ped_top_glow.png',
  './study_desk.jpg'];

self.addEventListener('install', (e) => {
  // no-cache like the fetch handler below, so a fresh install never stores copies from before a deploy.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'no-cache' })))));
  self.skipWaiting();
});

// Only our own old caches: every project site on <user>.github.io shares one cache storage.
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('gillog-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first so a new deploy shows up right away; the cache is only the offline fallback.
// no-cache: skip the browser's HTTP cache (GitHub Pages sets max-age=600) and revalidate with the server.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
