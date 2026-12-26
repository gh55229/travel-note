// 離線版：先用手機裡存的，背景再更新
const P='trip-note-',C=P+'v1',F=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(P)&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),S=new URL(self.registration.scope);
 if(r.method!=='GET'||u.origin!==S.origin||!u.pathname.startsWith(S.pathname))return;
 const k=r.mode==='navigate'?S.href:u.origin+u.pathname;
 const net=fetch(k,{cache:'no-cache'}).then(async x=>{if(x.ok)await(await caches.open(C)).put(k,x.clone());return x});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(k)).then(h=>h||net))});
