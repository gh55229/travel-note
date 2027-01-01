// 離線版：平常直接用手機裡存的；這個檔案的版本一變，就整份換新並自動重新整理
const V='26bbdb19ab',P='trip-note-',C=P+V,A=['manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch('./?v='+V,{cache:'no-store'}),t=await r.clone().text();
 if(!r.ok||!t.includes('data-v="'+V+'"'))throw Error('page not ready'); // 網站還沒換好就先不換，下次再試
 const c=await caches.open(C);await c.put(self.registration.scope,new Response(t,{headers:{'content-type':'text/html; charset=utf-8'}}));
 await c.addAll(A.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const old=(await caches.keys()).filter(n=>n.startsWith(P)&&n!==C);await Promise.all(old.map(n=>caches.delete(n)));await self.clients.claim();
 if(!old.length)return; // 第一次安裝不用重新整理
 for(const w of await self.clients.matchAll({type:'window'}))w.navigate(self.registration.scope+'?v='+V+new URL(w.url).hash).catch(()=>w.postMessage('reload'))})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),S=new URL(self.registration.scope);
 if(r.method!=='GET'||u.origin!==S.origin||!u.pathname.startsWith(S.pathname)||u.pathname.endsWith('/sw.js'))return;
 const k=r.mode==='navigate'?S.href:u.origin+u.pathname;
 e.respondWith(caches.open(C).then(c=>c.match(k)).then(h=>h||fetch(r)))});
