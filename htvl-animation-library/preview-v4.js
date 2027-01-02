(()=>{
"use strict";
const $=s=>document.querySelector(s),q=new URLSearchParams(location.search),root=new URL('./',location.href);
const app=$('#app'),viewer=$('#viewer'),viewport=$('#viewport'),space=$('#canvasSpace'),screen=$('#screen'),overlay=$('#overlay'),spinner=$('#spinner'),message=$('#message'),retry=$('#retry'),title=$('#heading'),status=$('#status'),cur=$('#current'),source=$('#source'),reload=$('#reload'),pause=$('#pause'),full=$('#full'),focus=$('#focus'),select=$('#itemSelect'),chips=$('#chips'),prev=$('#prev'),next=$('#next'),catalog=$('#catalog'),topicSelect=$('#topicSelect'),count=$('#count'),quality=$('#quality'),zoomOut=$('#zoomOut'),zoomIn=$('#zoomIn'),zoomReset=$('#zoomReset'),pan=$('#pan'),panLayer=$('#panLayer');
if(q.get('embed')==='1')document.body.classList.add('embedded');
let manifest,topicId,index=0,stage=null,generation=0,controller=null,objectUrl='',player=null,ready=false,panning=false,focusOn=false,drag=null;
let z=0;const zoomLevels=[1,1.25,1.5,2,2.5,3];let focusBeforeFullscreen=false;
const cache=new Map(),packCache=new Map();let cacheBytes=0;
const cacheLimit=25*1024*1024;
function setState(text,error=false){overlay.hidden=false;spinner.hidden=error;retry.hidden=!error;message.textContent=text;status.textContent=text}
function setReady(x){ready=x;reload.disabled=!x;zoomOut.disabled=!x||z===0;zoomIn.disabled=!x||z===zoomLevels.length-1;zoomReset.disabled=!x;pan.disabled=!x||z===0;pause.disabled=!x||!player}
function panMode(on){panning=on&&z>0&&ready;pan.setAttribute('aria-pressed',String(panning));panLayer.hidden=!panning;pan.title=panning?'Matikan mode geser untuk memakai tombol pada animasi':'Aktifkan mode geser';if(ready){status.textContent=panning?'Geser area animasi. Matikan Geser untuk memakai tombol asli.':stage?.type==='gif'?'Animasi GIF berjalan otomatis.':'Gunakan tombol pada animasi asli untuk berinteraksi.'}}
function fit({center=false}={}){
 if(!stage)return;const r=viewer.getBoundingClientRect(),ratio=stage.w/stage.h;
 const w=Math.max(1,Math.min(r.width-2,(r.height-2)*ratio)),h=w/ratio;
 const factor=zoomLevels[z],sw=w*factor,sh=h*factor;
 screen.style.width=sw+'px';screen.style.height=sh+'px';
 space.style.width=Math.max(r.width-1,sw)+'px';space.style.height=Math.max(r.height-1,sh)+'px';
 if(center){viewport.scrollLeft=Math.max(0,(space.offsetWidth-viewport.clientWidth)/2);viewport.scrollTop=Math.max(0,(space.offsetHeight-viewport.clientHeight)/2)}
 zoomReset.textContent=Math.round(factor*100)+'%';zoomOut.disabled=!ready||z===0;zoomIn.disabled=!ready||z===zoomLevels.length-1;pan.disabled=!ready||z===0;
}
new ResizeObserver(()=>fit({center:z===0})).observe(viewer);
function zoomTo(n){if(!ready)return;z=Math.max(0,Math.min(zoomLevels.length-1,n));if(z===0)panMode(false);fit({center:true});if(z>0&&!panning)status.textContent='Detail diperbesar. Pilih Geser untuk menggeser area tampilan.'}
function release(){controller?.abort();controller=null;try{player?.pause?.()}catch{}player?.remove();player=null;screen.replaceChildren();if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=''}ready=false;pause.textContent='Jeda';panMode(false);}
function addCache(id,b){if(b.byteLength>cacheLimit)return;cache.set(id,b);cacheBytes+=b.byteLength;while(cacheBytes>cacheLimit||cache.size>5){const k=cache.keys().next().value;cacheBytes-=cache.get(k).byteLength;cache.delete(k)}}
async function read(x,id,signal){
 if(cache.has(id)){const b=cache.get(id);cache.delete(id);cache.set(id,b);return b}
 let b;
 if(x.file){const r=await fetch(new URL(x.file,root),{signal});if(!r.ok)throw Error('HTTP '+r.status);b=await r.arrayBuffer()}
 else if(packCache.has(x.pack)){b=packCache.get(x.pack).slice(x.offset,x.offset+x.length)}
 else {const r=await fetch(new URL(x.pack,root),{signal,headers:{Range:'bytes='+x.offset+'-'+(x.offset+x.length-1)}});if(!r.ok)throw Error('HTTP '+r.status);const raw=await r.arrayBuffer();if(r.status===206)b=raw;else{if(raw.byteLength<x.offset+x.length)throw Error('Data tidak lengkap');b=raw.slice(x.offset,x.offset+x.length);if(raw.byteLength<=2000000){packCache.set(x.pack,raw);while(packCache.size>2)packCache.delete(packCache.keys().next().value)}}}
 if(b.byteLength!==x.length)throw Error('Ukuran data tidak cocok');if(!signal.aborted)addCache(id,b);return b;
}
function refreshControls(){const t=manifest.topics[topicId],it=t.items[index];count.textContent=(index+1)+' / '+t.items.length;select.value=String(index);[...chips.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));prev.disabled=index===0;next.disabled=index===t.items.length-1;cur.textContent=it.label;const x=manifest.media[it.id];source.title=x.source;source.textContent=x.source;const active=chips.children[index];if(active){const left=active.offsetLeft-chips.offsetLeft;chips.scrollLeft=Math.max(0,left-(chips.clientWidth-active.offsetWidth)/2)}}
async function choose(i,{keepZoom=false}={}){const t=manifest?.topics[topicId];if(!t||i<0||i>=t.items.length)return;const g=++generation;index=i;release();setReady(false);if(!keepZoom)z=0;refreshControls();let it=t.items[i],x=manifest.media[it.id];stage=x;fit({center:true});setState('Memuat animasi asli…');const ctrl=new AbortController();controller=ctrl;
 try {const b=await read(x,it.id,ctrl.signal);if(g!==generation)return;
  if(x.type==='gif'){objectUrl=URL.createObjectURL(new Blob([b],{type:'image/gif'}));const img=document.createElement('img');img.alt=it.label;screen.append(img);await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;ctrl.signal.addEventListener('abort',()=>rej(Error('Dibatalkan')),{once:true});img.src=objectUrl})}
  else if(x.type==='swf'){const runtime=window.RufflePlayer?.sources?.local??window.RufflePlayer?.newest?.();if(!runtime?.createPlayer)throw Error('Pemutar belum tersedia');const p=runtime.createPlayer();player=p;screen.append(p);await p.ruffle().load({data:new Uint8Array(b),base:root.href,quality:quality.value,autoplay:'on',unmuteOverlay:'hidden',allowScriptAccess:false,allowNetworking:'none',letterbox:'on',splashScreen:false})}
  else throw Error('Format bukan animasi');
  if(g!==generation)return;overlay.hidden=true;setReady(true);pause.textContent='Jeda';status.textContent=x.type==='gif'?'Animasi GIF berjalan otomatis.':'Gunakan tombol pada animasi asli untuk berinteraksi.';fit({center:true})
 }catch(e){if(g===generation&&!ctrl.signal.aborted){console.error('[HTVL preview]',e);setReady(false);reload.disabled=false;setState('Animasi belum dapat dimuat. Coba lagi atau pilih animasi lain.',true)}}
}
function renderTopic(id){const t=manifest?.topics[id];if(!t)return;topicId=id;topicSelect.value=id;title.textContent=t.title.replace(/^\d+\.\d+\s+/,'');select.replaceChildren();chips.replaceChildren();for(const [i,x] of t.items.entries()){const o=document.createElement('option');o.value=String(i);o.textContent=x.label;select.append(o);const b=document.createElement('button');b.type='button';b.textContent=x.label;b.title=x.label;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>choose(i));chips.append(b)}$('#selector').hidden=false;$('#oldVersion').href='./?'+new URLSearchParams({embed:q.get('embed')==='1'?'1':'0',topic:id,v:'3'});choose(0)}
let initializing=false;
async function init(){if(initializing)return;initializing=true;setState('Memuat koleksi animasi…');try{const r=await fetch(new URL('manifest.json?v=3',root));if(!r.ok)throw Error('manifest');manifest=await r.json();const keys=Object.keys(manifest.topics),target=q.get('topic');if(target&&!manifest.topics[target]){setState('Subbab ini tidak memiliki animasi. Cek bagian Video HTVL.',true);return}
 if(!target){catalog.hidden=false;topicSelect.replaceChildren();for(const id of keys){const t=manifest.topics[id],opt=document.createElement('option');opt.value=id;opt.textContent=t.grade+' | '+t.title;topicSelect.append(opt)}}
 renderTopic(target||keys[0]);}catch(e){console.error(e);setState('Daftar belum tersedia. Periksa koneksi dan coba lagi.',true)}finally{initializing=false}}
topicSelect.addEventListener('change',()=>renderTopic(topicSelect.value));select.addEventListener('change',()=>choose(+select.value));prev.addEventListener('click',()=>choose(index-1));next.addEventListener('click',()=>choose(index+1));reload.addEventListener('click',()=>choose(index,{keepZoom:true}));retry.addEventListener('click',()=>manifest&&topicId?choose(index,{keepZoom:true}):init());
pause.addEventListener('click',()=>{if(!ready||!player)return;try{if(player.isPlaying){player.pause();pause.textContent='Lanjut';status.textContent='Animasi dijeda. Perhatikan detail pada posisi ini.'}else{player.play();pause.textContent='Jeda';status.textContent='Animasi berjalan.'}}catch(e){console.warn(e);status.textContent='Gunakan tombol jeda pada animasi asli.'}});
quality.addEventListener('change',()=>{if(stage?.type==='swf')choose(index,{keepZoom:true});else if(ready)status.textContent='Kualitas GIF mengikuti gambar sumber.'});
zoomOut.addEventListener('click',()=>zoomTo(z-1));zoomIn.addEventListener('click',()=>zoomTo(z+1));zoomReset.addEventListener('click',()=>zoomTo(0));pan.addEventListener('click',()=>panMode(!panning));
panLayer.addEventListener('pointerdown',e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};panLayer.setPointerCapture(e.pointerId);e.preventDefault()});
panLayer.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;viewport.scrollLeft=drag.left-(e.clientX-drag.x);viewport.scrollTop=drag.top-(e.clientY-drag.y)});
for(const event of ['pointerup','pointercancel','lostpointercapture'])panLayer.addEventListener(event,()=>{drag=null});
function focusMode(on){focusOn=on;app.classList.toggle('focus',on);focus.setAttribute('aria-pressed',String(on));focus.textContent=on?'Keluar fokus':'Mode fokus';requestAnimationFrame(()=>fit({center:true}))}
focus.addEventListener('click',()=>focusMode(!focusOn));
function pseudo(on){app.classList.toggle('pseudo-fullscreen',on);full.textContent=on?'Keluar layar penuh':'Layar penuh ↗';if(on){focusBeforeFullscreen=focusOn;focusMode(true)}else focusMode(focusBeforeFullscreen)}
full.addEventListener('click',async()=>{try{if(app.classList.contains('pseudo-fullscreen'))pseudo(false);else if(document.fullscreenElement||document.webkitFullscreenElement){if(document.exitFullscreen)await document.exitFullscreen();else document.webkitExitFullscreen?.()}else if(app.requestFullscreen){try{await app.requestFullscreen()}catch{pseudo(true)}}else if(app.webkitRequestFullscreen)app.webkitRequestFullscreen();else pseudo(true)}catch{pseudo(!app.classList.contains('pseudo-fullscreen'))}});
document.addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement?'Keluar layar penuh':'Layar penuh ↗';requestAnimationFrame(()=>fit({center:true}))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&app.classList.contains('pseudo-fullscreen'))pseudo(false)});
addEventListener('pagehide',release);init();
})();
