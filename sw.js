// Fresh files when online, the last saved copy when not. Change V when files are added or removed.
const V='pondwise-2';
const SHELL=['./','index.html','app.css','art.js','core.js','platform.js','maker.js','screens.js','study.js','media.js','chat.js','start.js','manifest.webmanifest','apple-touch-icon.png','icons/icon-192.png','fonts/fonts.css','fonts/fredoka-latin-500-normal.woff2','fonts/fredoka-latin-600-normal.woff2','fonts/figtree-latin-400-normal.woff2','fonts/figtree-latin-500-normal.woff2','fonts/figtree-latin-600-normal.woff2','fonts/figtree-latin-700-normal.woff2','fonts/figtree-latin-400-italic.woff2','vendor/katex/katex.min.js','vendor/katex/katex.min.css','vendor/pdf.min.js','vendor/pdf.worker.min.js','vendor/mammoth.browser.min.js','vendor/jszip.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pondwise-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),base=new URL('./',self.location).pathname;if(r.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(base))return;
  const still=/\/(vendor|fonts)\//.test(u.pathname);
  e.respondWith((async()=>{const c=await caches.open(V),had=await c.match(r,{ignoreSearch:true});if(still&&had)return had;
    const net=fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'}).then(async x=>{if(x.ok)await c.put(u.pathname,x.clone()).catch(()=>{});return x});
    if(!had)return net.catch(async err=>{if(r.mode==='navigate')return(await c.match('index.html'))||Promise.reject(err);throw err});
    return Promise.race([net.then(x=>x.ok?x:had).catch(()=>had),new Promise(d=>setTimeout(()=>d(had),3500))])})())});
