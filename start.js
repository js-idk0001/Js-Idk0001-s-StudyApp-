// Opens the app, fits it around the iPhone keyboard, and keeps it up to date.
(async()=>{const t0=Date.now();openStore();AI.load();
  const vv=visualViewport;if(vv){const fit=()=>{const kb=Math.max(0,innerHeight-vv.height-vv.offsetTop),up=innerHeight-vv.height>120&&vv.scale===1,s=document.documentElement.style;s.setProperty('--vh',up?vv.height+'px':'100%');s.setProperty('--vt',up?vv.offsetTop+'px':'0px');s.setProperty('--kb',up?kb+'px':'0px');document.documentElement.classList.toggle('kb',up)};vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);fit()}
  if(window.speechSynthesis){speechSynthesis.getVoices();addEventListener('pointerup',()=>{try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch{}},{once:true})}
  document.documentElement.classList.toggle('calm',!!S.me.calm);await wait(Math.max(0,(calm()?0:1200)-(Date.now()-t0)));
  const h=location.hash.slice(1);if(TABS.some(t=>t[0]===h))S.tab=h;$('#app').hidden=false;render();$('#splash').classList.add('go');setTimeout(()=>$('#splash').remove(),700);if(!sets().length)onboard();
  if('serviceWorker'in navigator&&isSecureContext){const had=!!navigator.serviceWorker.controller;let done=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||done)return;done=true;const quiet=()=>{if(!stack.length)location.reload();else setTimeout(quiet,4000)};quiet()});try{const r=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}catch{}}
})();
