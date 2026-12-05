/* Suyuf service worker: app shell cached, navigation network-first so a new build lands */
const CACHE='suyuf-v56';
const SHELL=['./','./index.html','./assets.js?v=54','./manifest.json',
  './icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()).catch(()=>{}));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==location.origin) return;
  const isDoc=req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('index.html');
  if(isDoc){
    e.respondWith(fetch(req).then(r=>{
      const cp=r.clone(); caches.open(CACHE).then(c=>c.put('./index.html',cp)); return r;
    }).catch(()=>caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{
    const cp=r.clone(); caches.open(CACHE).then(c=>c.put(req,cp)); return r;
  }).catch(()=>hit)));
});
