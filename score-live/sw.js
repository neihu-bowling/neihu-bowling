// 正式版：只管 /score-live/（字型等共用檔案在 /score/），不影響報名系統和測試版。開過一次後，沒有網路也能打開。
// 每次打開都先向網站拿最新的頁面，3 秒拿不到就用存好的；已經開著的頁面不會突然變動。
const V='slive-15',FILES=['./','manifest.webmanifest','../score/icon.png','../score/fonts.css','../score/fonts/hun.woff2','../score/firebase-app-compat.js','../score/firebase-auth-compat.js','../score/firebase-database-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('slive-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!['./','../score/'].some(p=>u.pathname.startsWith(new URL(p,location).pathname)))return;
 e.respondWith((async()=>{const c=await caches.open(V),nav=e.request.mode==='navigate',k=e.request.mode==='navigate'?new URL('./',location).href:e.request,h=await c.match(k);if(nav&&h){try{const r=await Promise.race([fetch(k,{cache:'no-store'}),new Promise((_,n)=>setTimeout(n,3000))]);if(r.ok){await c.put(k,r.clone());return r}}catch{}return h}if(h)return h;const r=await fetch(e.request);if(r.ok&&u.pathname.includes('/fonts/'))c.put(e.request,r.clone());return r})())});
