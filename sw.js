const P='durus-haram-',C=P+'ac51ec2c3773';
const FILES=["./", "assets/app.js", "assets/pwa.js", "assets/style.css", "biographie.html", "conclusion.html", "eloge.html", "fondation.html", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/eb-garamond-latin-400-italic.woff2", "fonts/eb-garamond-latin-400-normal.woff2", "fonts/eb-garamond-latin-700-normal.woff2", "fonts/eb-garamond-latin-ext-400-italic.woff2", "fonts/eb-garamond-latin-ext-400-normal.woff2", "fonts/eb-garamond-latin-ext-700-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png", "icons/maskable-512.png", "index-fatwas.html", "index.html", "introduction.html", "lecon-01.html", "lecon-02.html", "lecon-03.html", "lecon-04.html", "lecon-05.html", "lecon-06.html", "lecon-07.html", "lecon-08.html", "lecon-09.html", "lecon-10.html", "lecon-11.html", "lecon-12.html", "lecon-13.html", "lecon-14.html", "lecon-15.html", "lecon-16.html", "lecon-17.html", "lecon-18.html", "lecon-19.html", "lecon-20.html", "lecon-21.html", "lecon-22.html", "lecon-23.html", "manifest.webmanifest", "note-traduction.html", "presentation.html", "questions-02.html", "questions-03.html", "questions-04.html", "questions-05.html", "questions-06.html", "questions-07.html", "questions-08.html", "questions-09.html", "questions-10.html", "questions-11.html", "questions-12.html", "questions-13.html", "questions-14.html", "questions-15.html", "questions-16.html", "questions-17.html", "questions-18.html", "questions-19.html", "questions-20.html", "questions-21.html", "questions-22.html", "questions-23.html"];
async function clean(r){if(!r.redirected)return r;return new Response(await r.blob(),{status:200,headers:r.headers})}
async function tell(m){(await self.clients.matchAll({includeUncontrolled:true,type:'window'})).forEach(c=>c.postMessage(m))}
let job=null;
function fill(){return job||(job=doFill().finally(()=>{job=null}))}
async function doFill(){const c=await caches.open(C);let done=0;const missing=[],queue=FILES.slice();
async function worker(){while(queue.length){const f=queue.shift();let ok=!!(await c.match(f,{ignoreVary:true}));
for(let i=0;!ok&&i<3;i++){try{const r=await fetch(new Request(f,{cache:'reload'}));if(r.ok){await c.put(f,await clean(r));ok=true}else if(r.status===404)break}catch(e){}}
if(ok)done++;else missing.push(f);await tell({type:'offline',done,total:FILES.length,missing,end:false})}}
await Promise.all([worker(),worker(),worker(),worker()]);
if(!missing.length)for(const n of await caches.keys())if(n.startsWith(P)&&n!==C)await caches.delete(n);
await tell({type:'offline',done,total:FILES.length,missing,end:true})}
self.addEventListener('install',e=>{e.waitUntil(fill().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('message',e=>{if(e.data==='sync')e.waitUntil(fill())});
async function answer(req){const o={ignoreSearch:true,ignoreVary:true},c=await caches.open(C);
let r=await c.match(req,o);if(r)return r;
try{r=await fetch(req);if(r.ok&&r.status===200){const k=await clean(r.clone());await c.put(req.url.split(/[?#]/)[0],k)}return req.mode==='navigate'?clean(r):r}
catch(e){r=await caches.match(req,o);if(r)return r;
if(req.mode==='navigate'){const u=new URL(req.url);if(!/\.\w+$|\/$/.test(u.pathname)){r=await caches.match(u.pathname+'.html',o);if(r)return r}r=await caches.match(new URL('index.html',self.registration.scope).href,o);if(r)return r}
return Response.error()}}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(answer(e.request))});
