const CACHE_NAME = 'mo-lop2-v4.0.0';
const SHELL_ASSETS = [
  './',
  './index.html',
  './ioe.html',
  './toan.html',
  './tieng-viet.html',
  './luyen-de-hk1.html',
  './b_t_p_l_i_luy_n_g_10_ng_n.html',
  './styles.css?v=4.0.0',
  './assets/core.css?v=4.0.0',
  './assets/hk1.css?v=4.0.0',
  './assets/core.js?v=4.0.0',
  './assets/mastery.js?v=4.0.0',
  './assets/hk1.js?v=4.0.0',
  './assets/v3/media/manifest-media.js?v=4.0.0',
  './config.js?v=4.0.0',
  './data.js?v=4.0.0',
  './ioe-parent-guide.js?v=4.0.0',
  './app.js?v=4.0.0',
  './read-aloud-data.js?v=4.0.0',
  './exams-data.js?v=4.0.0',
  './assets/v3/img/phong-welcome-chibi.webp',
  './assets/v3/img/phong-tease-chibi.webp',
  './assets/v3/img/phong-praise-chibi.webp',
  './assets/v3/img/icon-192.png',
  './assets/v3/img/avatar-rookie.webp',
  './assets/v3/img/ui-flame.webp',
  './assets/v3/img/ui-coin.webp',
  './assets/v3/img/ui-chest-open.webp',
  './assets/v3/img/ui-chest-closed.webp',
  './assets/v3/img/car-red.webp',
  './assets/v3/img/bg-arena-dragon.webp',
  './assets/v3/img/bg-arena-slime.webp',
  './assets/v3/img/bg-arena-robot.webp',
  './assets/v3/img/bg-racetrack.webp',
  './assets/v4/badges/rank-1.png',
  './assets/v4/badges/rank-2.png',
  './assets/v4/badges/rank-3.png',
  './assets/v4/badges/rank-4.png',
  './assets/v4/badges/rank-5.png',
  './assets/v4/icons/ioe.png',
  './assets/v4/icons/toan.png',
  './assets/v4/icons/tieng-viet.png',
  './assets/v4/icons/typing.png',
  './assets/v4/monsters/dragon-defeat.png',
  './assets/v4/monsters/dragon-healthy.png',
  './assets/v4/monsters/dragon-hit.png',
  './assets/v4/monsters/letter-defeat.png',
  './assets/v4/monsters/letter-healthy.png',
  './assets/v4/monsters/letter-hit.png',
  './assets/v4/monsters/math-defeat.png',
  './assets/v4/monsters/math-healthy.png',
  './assets/v4/monsters/math-hit.png',
  './assets/exams/toan/clock_10_0.svg',
  './assets/exams/toan/clock_2_0.svg',
  './assets/exams/toan/clock_2_30.svg',
  './assets/exams/toan/clock_3_15.svg',
  './assets/exams/toan/clock_4_0.svg',
  './assets/exams/toan/clock_4_15.svg',
  './assets/exams/toan/clock_4_30.svg',
  './assets/exams/toan/clock_5_30.svg',
  './assets/exams/toan/clock_6_15.svg',
  './assets/exams/toan/clock_7_15.svg',
  './assets/exams/toan/clock_7_30.svg',
  './assets/exams/toan/clock_8_30.svg',
  './assets/exams/toan/clock_9_0.svg',
  './assets/exams/toan/clock_9_30.svg',
  './assets/exams/toan/flow_d12.svg',
  './assets/exams/toan/flow_d13.svg',
  './assets/exams/toan/flow_d15.svg',
  './assets/exams/toan/flow_d16.svg',
  './assets/exams/toan/flow_d17.svg',
  './assets/exams/toan/flow_d19.svg',
  './assets/exams/toan/poly_3_2_4_4.svg',
  './assets/exams/toan/poly_3_4_2_8.svg',
  './assets/exams/toan/poly_3_6_5_4.svg',
  './assets/exams/toan/poly_3_7_6_3.svg',
  './assets/exams/toan/poly_3_7_6_7.svg',
  './assets/exams/toan/poly_3_8_2_8.svg',
  './assets/exams/toan/poly_3_8_7_5.svg',
  './assets/exams/toan/poly_3_9_2_4.svg',
  './assets/exams/toan/poly_3_9_8_3.svg',
  './assets/exams/toan/poly_4_2_5_7_9.svg',
  './assets/exams/toan/poly_4_2_6_2_3.svg',
  './assets/exams/toan/poly_4_4_3_5_6.svg',
  './assets/exams/toan/poly_4_4_9_6_7.svg',
  './assets/exams/toan/poly_4_6_5_6_5.svg',
  './assets/exams/toan/poly_4_7_3_8_6.svg',
  './assets/exams/toan/poly_4_7_9_4_6.svg',
  './assets/exams/toan/poly_4_8_8_4_3.svg',
  './assets/exams/toan/poly_4_9_6_4_5.svg',
  './assets/exams/toan/pts_abcde.svg',
  './assets/exams/toan/quad_2.svg',
  './assets/exams/toan/quad_2x2.svg',
  './assets/exams/toan/quad3_and_tri2.svg',
  './assets/exams/toan/seg_3.svg',
  './assets/exams/toan/seg_4.svg',
  './assets/exams/toan/tri_2.svg',
  './assets/exams/toan/tri_3.svg',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('mo-lop2-') && k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isMediaAsset(pathname) {
  return /\.(webp|png|jpg|jpeg|svg|mp3|mp4)$/i.test(pathname);
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (isMediaAsset(url.pathname)) {
    // Cache-First for media assets; only cache HTTP 200 (never cache 206 partial video/audio ranges)
    event.respondWith(
      caches.match(req).then(cached => {
        if (cached) return cached;
        return fetch(req).then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-First for HTML/JS/CSS/JSON
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
