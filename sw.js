/* Suyuf service worker.
   Cache Storage is shared by every app on this origin (hayo-eg.github.io), so this
   worker only ever touches caches whose name starts with "suyuf-". It never deletes
   another app's cache. */
const VNUM='116';
const VERSION='v'+VNUM;
const PREFIX='suyuf-';
const CACHE=PREFIX+VERSION;
/* every entry carries the same version as index.html, so the precache matches what the page asks for */
const SHELL=['./','./index.html','./assets.js?v='+VNUM,'./env-assets.js?v='+VNUM,'./manifest.json','./castle.png',
  './icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png'];

let PRECACHE_LOG=[];
async function precache(){
  const c=await caches.open(CACHE);
  const res=[];
  for(const u of SHELL){
    try{ await c.add(u); res.push({u,ok:true}); }
    catch(e1){
      /* one retry: install-time fetches can be aborted while the page is still loading */
      try{ await c.add(u); res.push({u,ok:true,retry:true}); }
      catch(e2){ res.push({u,ok:false,err:String((e2&&e2.message)||e2)}); }
    }
  }
  PRECACHE_LOG=res;
  return res;
}
self.addEventListener('install',e=>{
  /* Never block activation on network: a stalled precache must not leave the app
     uncontrolled. The cache is created here and filled by activate + first use. */
  e.waitUntil(caches.open(CACHE).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys()
      /* ONLY our own caches, matched by prefix. A blanket delete here would wipe
         sibling apps on the same origin (e.g. BONO's cached model parts). */
      .then(keys=>keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE))
      .then(old=>Promise.all(old.map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
      .then(()=>precache().catch(()=>{}))   /* top-up if the install-time pass came up short */
  );
});

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==location.origin) return;
  if(!url.pathname.startsWith('/suyuf/')) return;   /* never touch other apps' requests */

  const isDoc=req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('index.html');
  if(isDoc){
    /* network-first so a new build lands, cache as the offline fallback */
    e.respondWith(fetch(req).then(r=>{
      if(r&&r.ok){ const cp=r.clone(); caches.open(CACHE).then(c=>c.put('./index.html',cp)).catch(()=>{}); }
      return r;
    }).catch(()=>caches.match('./index.html').then(hit=>hit||caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{
    if(r&&r.ok){ const cp=r.clone(); caches.open(CACHE).then(c=>c.put(req,cp)).catch(()=>{}); }
    return r;
  }).catch(()=>hit)));
});

/* diagnostics: ask the worker to re-run the precache and report each failure */
self.addEventListener('message',e=>{
  if(e.data&&e.data.cmd==='log'){ const port0=e.ports&&e.ports[0]; if(port0) port0.postMessage({log:PRECACHE_LOG,cache:CACHE}); return; }
  if(!e.data||e.data.cmd!=='precache-now') return;
  const port=e.ports&&e.ports[0];
  caches.open(CACHE).then(c=>
    Promise.all(SHELL.map(u=>c.add(u).then(()=>({u,ok:true})).catch(err=>({u,ok:false,err:String((err&&err.message)||err)}))))
  ).then(res=>{ if(port) port.postMessage({cache:CACHE,res}); });
});
