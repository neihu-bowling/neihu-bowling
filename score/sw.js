// 只管 /score/ 這個資料夾，不影響報名系統。開過一次後，沒有網路也能打開。
// 改版時改 V；新版下載好後，等下一次打開才換，比賽中不會突然變動。
const V='score-1',FILES=['./','manifest.webmanifest','icon.png','fonts.css','firebase-app-compat.js','firebase-auth-compat.js','firebase-database-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('score-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
 e.respondWith((async()=>{const c=await caches.open(V),k=e.request.mode==='navigate'?new URL('./',location).href:e.request,h=await c.match(k);if(h)return h;const r=await fetch(e.request);if(r.ok&&u.pathname.includes('/fonts/'))c.put(e.request,r.clone());return r})())});
