const C='m3u8-player-v1';
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png',
'https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js','https://cdn.jsdelivr.net/npm/mpegts.js@1.7.3/dist/mpegts.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(!SHELL.some(u=>e.request.url.endsWith(u.replace('./','')) || e.request.url===u) && new URL(e.request.url).origin!==location.origin) return; // streams, logos e listas passam direto
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
