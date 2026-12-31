const C='waypoint-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Utamakan internet agar versi baru langsung tampil; pakai simpanan saat offline
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(fetch(e.request).then(r=>{const s=r.clone();caches.open(C).then(c=>c.put(e.request,s));return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
