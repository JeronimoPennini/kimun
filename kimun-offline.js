
const CACHE = 'kimun-' + "113304606d0d54fa";
const RUTAS = ["assets/AssetManifest.bin","assets/AssetManifest.bin.json","assets/FontManifest.json","assets/NOTICES","assets/assets/fonts/Fraunces-600.ttf","assets/assets/fonts/Fraunces-OFL.txt","assets/assets/fonts/NotoSans-400.ttf","assets/assets/fonts/NotoSans-OFL.txt","assets/assets/fonts/NunitoSans-400.ttf","assets/assets/fonts/NunitoSans-600.ttf","assets/assets/fonts/NunitoSans-700.ttf","assets/assets/fonts/NunitoSans-OFL.txt","assets/assets/images/lecciones/100.webp","assets/assets/images/lecciones/101.webp","assets/assets/images/lecciones/102.webp","assets/assets/images/lecciones/103.webp","assets/assets/images/lecciones/104.webp","assets/assets/images/lecciones/105.webp","assets/assets/images/lecciones/106.webp","assets/assets/images/lecciones/107.webp","assets/assets/images/lecciones/108.webp","assets/assets/images/lecciones/109.webp","assets/assets/images/lecciones/110.webp","assets/assets/images/lecciones/111.webp","assets/assets/images/lecciones/112.webp","assets/assets/images/lecciones/113.webp","assets/assets/images/lecciones/114.webp","assets/assets/images/lecciones/12.webp","assets/assets/images/lecciones/177.webp","assets/assets/images/lecciones/180.webp","assets/assets/images/lecciones/181.webp","assets/assets/images/lecciones/182.webp","assets/assets/images/lecciones/183.webp","assets/assets/images/lecciones/184.webp","assets/assets/images/lecciones/185.webp","assets/assets/images/lecciones/186.webp","assets/assets/images/lecciones/187.webp","assets/assets/images/lecciones/188.webp","assets/assets/images/lecciones/189.webp","assets/assets/images/lecciones/190.webp","assets/assets/images/lecciones/191.webp","assets/assets/images/lecciones/192.webp","assets/assets/images/lecciones/193.webp","assets/assets/images/lecciones/194.webp","assets/assets/images/lecciones/195.webp","assets/assets/images/lecciones/196.webp","assets/assets/images/lecciones/197.webp","assets/assets/images/lecciones/198.webp","assets/assets/images/lecciones/199.webp","assets/assets/images/lecciones/200.webp","assets/assets/images/lecciones/27.webp","assets/assets/images/lecciones/28.webp","assets/assets/images/lecciones/29.webp","assets/assets/images/lecciones/30.webp","assets/assets/images/lecciones/31.webp","assets/assets/images/lecciones/32.webp","assets/assets/images/lecciones/33.webp","assets/assets/images/lecciones/34.webp","assets/assets/images/lecciones/35.webp","assets/assets/images/lecciones/36.webp","assets/assets/images/lecciones/37.webp","assets/assets/images/lecciones/38.webp","assets/assets/images/lecciones/39.webp","assets/assets/images/lecciones/70.webp","assets/assets/images/lecciones/71.webp","assets/assets/images/lecciones/72.webp","assets/assets/images/lecciones/73.webp","assets/assets/images/lecciones/74.webp","assets/assets/images/lecciones/75.webp","assets/assets/images/lecciones/76.webp","assets/assets/images/lecciones/77.webp","assets/assets/images/lecciones/78.webp","assets/assets/images/lecciones/79.webp","assets/assets/images/lecciones/80.webp","assets/assets/images/lecciones/81.webp","assets/assets/images/lecciones/82.webp","assets/assets/images/lecciones/83.webp","assets/assets/images/lecciones/84.webp","assets/assets/images/lecciones/85.webp","assets/assets/images/lecciones/86.webp","assets/assets/images/lecciones/87.webp","assets/assets/images/lecciones/88.webp","assets/assets/images/lecciones/89.webp","assets/assets/images/lecciones/90.webp","assets/assets/images/lecciones/91.webp","assets/assets/images/lecciones/92.webp","assets/assets/images/lecciones/93.webp","assets/assets/images/lecciones/94.webp","assets/assets/images/lecciones/95.webp","assets/assets/images/lecciones/96.webp","assets/assets/images/lecciones/97.webp","assets/assets/images/lecciones/98.webp","assets/assets/images/lecciones/99.webp","assets/assets/images/lecciones/oveja.webp","assets/assets/images/lecciones/saludo.webp","assets/assets/images/mujer_kultrum.webp","assets/assets/images/mujer_mate.webp","assets/assets/unidades.json","assets/assets/vocabulario.json","assets/fonts/MaterialIcons-Regular.otf","assets/shaders/ink_sparkle.frag","assets/shaders/stretch_effect.frag","canvaskit/canvaskit.js","canvaskit/canvaskit.js.symbols","canvaskit/canvaskit.wasm","canvaskit/chromium/canvaskit.js","canvaskit/chromium/canvaskit.js.symbols","canvaskit/chromium/canvaskit.wasm","canvaskit/skwasm.js","canvaskit/skwasm.js.symbols","canvaskit/skwasm.wasm","canvaskit/skwasm_heavy.js","canvaskit/skwasm_heavy.js.symbols","canvaskit/skwasm_heavy.wasm","canvaskit/webparagraph/canvaskit.js","canvaskit/webparagraph/canvaskit.js.symbols","canvaskit/webparagraph/canvaskit.wasm","canvaskit/wimp.js","canvaskit/wimp.js.symbols","canvaskit/wimp.wasm","flutter.js","flutter_bootstrap.js","icons/apple-touch-icon.png","icons/kimun-192.png","icons/kimun-512.png","index.html","main.dart.js","manifest.json","version.json"];
const BASE = self.registration.scope;
const RECURSOS = new Set(RUTAS.map(ruta => new URL(ruta, BASE).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(
    RUTAS.map(ruta => new Request(new URL(ruta, BASE), { cache: 'reload' }))
  )));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const versions = await caches.keys();
    await Promise.all(versions.filter(key => key.startsWith('kimun-') && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(BASE)) return;
  const url = new URL(event.request.url);
  url.search = '';
  const navigation = event.request.mode === 'navigate';
  if (!navigation && !RECURSOS.has(url.href)) return;
  const key = navigation ? new URL('index.html', BASE).href : url.href;
  event.respondWith(caches.open(CACHE).then(async cache =>
    (await cache.match(key)) ?? fetch(event.request)
  ));
});
