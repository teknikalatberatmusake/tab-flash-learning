(()=>{"use strict";
 const $=s=>document.querySelector(s), q=new URLSearchParams(location.search), root=new URL('./',location.href),
 app=$('#app'), viewer=$('#viewer'), screen=$('#screen'), overlay=$('#overlay'), spinner=$('#spinner'), message=$('#message'), retry=$('#retry'), title=$('#heading'), status=$('#status'), cur=$('#current'), source=$('#source'), reload=$('#reload'), full=$('#full'), select=$('#itemSelect'), buttons=$('#buttons'), prev=$('#prev'), next=$('#next'), catalog=$('#catalog'), topicSelect=$('#topicSelect'), count=$('#count');
 if(q.get('embed')==='1')document.body.classList.add('embedded');
 let manifest, topicId, index=0, stage=null, generation=0, request=null, objectUrl='', player=null;
 const fullPacks=new Map();
 function state(text,error=false){message.textContent=text;spinner.hidden=error;retry.hidden=!error;overlay.hidden=false;status.textContent=text}
 function fit(){if(!stage)return;let r=viewer.getBoundingClientRect(),ratio=stage.w/stage.h;let width=Math.max(1,Math.min(r.width-2,(r.height-2)*ratio));screen.style.width=width+'px';screen.style.height=width/ratio+'px';}
 new ResizeObserver(fit).observe(viewer);
 function release(){request?.abort();request=null;player?.remove();player=null;screen.querySelector('video')?.pause();screen.replaceChildren();if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl='';}}
 async function bytes(x,signal){
   if(x.file){const r=await fetch(new URL(x.file,root),{signal});if(!r.ok)throw Error('HTTP '+r.status);const b=await r.arrayBuffer();if(b.byteLength!==x.length)throw Error('Ukuran data tidak cocok');return b;}
   if(fullPacks.has(x.pack))return fullPacks.get(x.pack).slice(x.offset,x.offset+x.length);
   const r=await fetch(new URL(x.pack,root),{signal,headers:{Range:'bytes='+x.offset+'-'+(x.offset+x.length-1)}});
   if(!r.ok)throw Error('HTTP '+r.status);
   const b=await r.arrayBuffer();if(r.status===206){if(b.byteLength!==x.length)throw Error('Ukuran data tidak cocok');return b;}
   if(b.byteLength<x.offset+x.length)throw Error('Data tidak lengkap');fullPacks.set(x.pack,b);
   while(fullPacks.size>2)fullPacks.delete(fullPacks.keys().next().value);
   return b.slice(x.offset,x.offset+x.length);
 }
 function controls(){const t=manifest.topics[topicId], item=t.items[index];count.textContent='Pilihan '+(index+1)+' dari '+t.items.length;select.value=String(index);[...buttons.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));prev.disabled=index===0;next.disabled=index===t.items.length-1;cur.textContent=item.label;const x=manifest.media[item.id];source.textContent=x.source;source.title=x.source;fit();}
 async function choose(i){const t=manifest.topics[topicId];if(!t||i<0||i>=t.items.length)return;const g=++generation;index=i;release();controls();let item=t.items[i],x=manifest.media[item.id];stage=x;fit();reload.disabled=true;state('Memuat animasi asli...');const ctrl=new AbortController();request=ctrl;
  try{if(x.type==='mp4'){const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='metadata';video.muted=true;video.src=new URL(x.file,root);video.setAttribute('aria-label',item.label);screen.append(video);await new Promise((resolve,reject)=>{video.addEventListener('loadedmetadata',resolve,{once:true});video.addEventListener('error',()=>reject(Error('Video tidak tersedia')),{once:true});ctrl.signal.addEventListener('abort',()=>reject(Error('Dibatalkan')),{once:true})});if(g!==generation)return;overlay.hidden=true;status.textContent='Video animasi asli (tanpa audio). Gunakan kontrol pemutaran untuk belajar.';fit();video.play().catch(()=>{});return;}const b=await bytes(x,ctrl.signal);if(g!==generation)return;
   if(x.type==='gif'){objectUrl=URL.createObjectURL(new Blob([b],{type:'image/gif'}));const img=document.createElement('img');img.alt=item.label;screen.append(img);await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=objectUrl});}
   else {const runtime=window.RufflePlayer?.sources?.local??window.RufflePlayer?.newest?.();if(!runtime?.createPlayer)throw Error('Pemutar belum tersedia');const p=runtime.createPlayer();player=p;screen.append(p);await p.ruffle().load({data:new Uint8Array(b),base:root.href,autoplay:'on',unmuteOverlay:'hidden',allowScriptAccess:false,allowNetworking:'none',letterbox:'on',splashScreen:false});}
   if(g!==generation)return;overlay.hidden=true;status.textContent=x.type==='gif'?'Animasi berjalan otomatis. Gunakan Ulangi untuk mulai dari awal.':'Animasi asli siap. Gunakan kontrol pada gambar jika tersedia.';fit();
  }catch(e){if(g===generation&&!ctrl.signal.aborted){console.error('[HTVL]',e);state('Animasi belum dapat dimuat. Periksa koneksi lalu coba lagi atau pilih animasi lain.',true)}}finally{if(g===generation)reload.disabled=false}
 }
 function renderTopic(id){if(!manifest.topics[id])return;topicId=id;const t=manifest.topics[id];topicSelect.value=id;title.textContent=t.title.replace(/^\d+\.\d+\s+/,'');select.replaceChildren();buttons.replaceChildren();t.items.forEach((x,i)=>{const option=document.createElement('option');option.value=String(i);option.textContent=x.label;select.append(option);const b=document.createElement('button');b.type='button';b.textContent=x.label;b.title=x.label;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>choose(i));buttons.append(b)});$('#selector').hidden=false;choose(0);}
 async function init(){state('Memuat daftar animasi...');try{const r=await fetch(new URL('manifest.json?v=2',root));if(!r.ok)throw Error('manifest');manifest=await r.json();const keys=Object.keys(manifest.topics);const selected=q.get('topic');if(selected&&!manifest.topics[selected]){state('Subbab ini belum tersedia. Hubungi guru.',true);return}
  if(!selected){catalog.hidden=false;keys.forEach(id=>{const t=manifest.topics[id];const opt=document.createElement('option');opt.value=id;opt.textContent=t.grade+' | '+t.title;topicSelect.append(opt)});topicSelect.addEventListener('change',()=>renderTopic(topicSelect.value))}
  renderTopic(selected||keys[0]);
 }catch(e){console.error(e);state('Daftar animasi belum tersedia. Coba lagi.',true)}}
 select.addEventListener('change',()=>choose(Number(select.value)));prev.addEventListener('click',()=>choose(index-1));next.addEventListener('click',()=>choose(index+1));reload.addEventListener('click',()=>choose(index));retry.addEventListener('click',()=>manifest&&topicId?choose(index):init());
 full.addEventListener('click',async()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement){await(document.exitFullscreen?.()||document.webkitExitFullscreen?.())}else if(app.requestFullscreen)await app.requestFullscreen();else if(app.webkitRequestFullscreen)app.webkitRequestFullscreen();else status.textContent='Gunakan layar penuh HTVL atau putar perangkat ke landscape.'}catch{status.textContent='Gunakan layar penuh HTVL atau putar perangkat ke landscape.'}});document.addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement?'Keluar layar penuh':'Layar penuh';fit()});addEventListener('pagehide',release);init();
})();
