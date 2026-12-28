/* HTVL: same-origin Flash files, one Ruffle player, no simulated external valve controls. */
(() => {
  'use strict';
  const assets = new Map(Object.entries({
  "Main Relief Valve - Poppet Type": [
    640,
    480,
    "Main Relief Valve — Poppet Type"
  ],
  "Main Relief Valve - Piston Type": [
    640,
    480,
    "Main Relief Valve — Piston Type"
  ],
  "Main Relief - Pilot Type": [
    640,
    480,
    "Main Relief Valve — Pilot Type"
  ],
  "Check Valve": [
    640,
    480,
    "Check Valve"
  ],
  "Suction Valve": [
    640,
    480,
    "Suction Valve"
  ],
  "Quick Drop": [
    860,
    640,
    "Quick Drop Valve"
  ],
  "Demand Valve": [
    860,
    640,
    "Demand Valve"
  ],
  "PILOT PRESSURE VALVE": [
    860,
    640,
    "Pilot Pressure Valve"
  ],
  "pressure control valve piston type": [
    550,
    400,
    "Pressure Control Valve — Piston Type"
  ],
  "PPC Travel PC": [
    860,
    640,
    "PPC Travel PC"
  ],
  "Basic Circuit - Open Center System": [
    640,
    480,
    "Basic Circuit — Open Center"
  ],
  "Basic Circuit - Closed Center System": [
    650,
    500,
    "Basic Circuit — Closed Center"
  ]
}));
  const area = document.getElementById('area');
  const stage = document.getElementById('stage');
  const status = document.getElementById('status');
  const title = document.getElementById('valve-title');
  const expand = document.getElementById('expand');
  const reset = document.getElementById('reload');
  const param = new URLSearchParams(location.search);
  const embedded = window.self !== window.top || param.get('embed') === '1';
  if (embedded && param.get('toolbar') !== '1') document.documentElement.classList.add('embedded');
  // Static legacy pages always use their own file; only the shared viewer uses the query.
  const key = stage.dataset.file || param.get('file') || 'Main Relief Valve - Poppet Type';
  const asset = assets.get(key);
  reset.addEventListener('click', () => location.reload());
  function showMessage(text, retry) {
    status.hidden = false;
    status.replaceChildren();
    const message = document.createElement('span');
    message.className = 'message';
    message.textContent = text;
    status.append(message);
    if (retry) {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.textContent = 'Coba lagi';
      btn.addEventListener('click', () => location.reload());
      status.append(btn);
      if (embedded) {
        const a = document.createElement('a');
        a.className = 'action-link'; a.href = location.href;
        a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Buka di tab baru';
        status.append(a);
      }
    }
  }
  if (!asset) {
    title.textContent = 'Animasi tidak ditemukan';
    showMessage('Nama animasi tidak terdaftar. Kembali ke materi Control Valve di HTVL.', false);
    return;
  }
  const [width,height,label] = asset;
  const ratio = width / height;
  title.textContent = label;
  document.title = label + ' — Referensi HTVL';
  stage.style.setProperty('--ratio', String(ratio));
  // Fit both constraints (not just width), including landscape and nested iframes.
  function fit() {
    const w = area.clientWidth;
    const h = area.clientHeight;
    if (!w || !h) return;
    const fitWidth = Math.min(w, h * ratio);
    stage.style.width = Math.floor(fitWidth) + 'px';
    stage.style.height = Math.floor(fitWidth / ratio) + 'px';
  }
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(area);
  window.addEventListener('resize',fit,{passive:true});
  document.addEventListener('fullscreenchange',fit);
  fit();
  expand.addEventListener('click',async()=> {
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(()=>{});
      return;
    }
    try {
      if (!area.requestFullscreen) throw new Error('Fullscreen unavailable');
      await area.requestFullscreen();
    } catch {
      // For restrictive in-app browsers, maximize usable space and keep an exit route.
      if (embedded) {
        const u = new URL(location.href); u.searchParams.delete('embed'); u.searchParams.set('toolbar','1');
        window.open(u.href,'_blank','noopener');
      } else {
        document.documentElement.classList.toggle('zoomed');
        if (document.documentElement.classList.contains('zoomed')) {
          const exit = document.createElement('button');
          exit.textContent = 'Keluar layar penuh'; exit.id='exit-maximized';
          exit.style.cssText='position:fixed;top:8px;right:8px;z-index:10';
          exit.addEventListener('click',()=>{
            document.documentElement.classList.remove('zoomed');exit.remove();fit();
          });
          document.body.append(exit);
        }
        fit();
      }
    }
  });
  window.RufflePlayer = window.RufflePlayer || {};
  window.RufflePlayer.config = {
    scale: 'showAll',
    forceScale: true,
    autoplay: embedded ? 'on' : 'off',
    unmuteOverlay: embedded ? 'hidden' : 'visible',
    allowScriptAccess: false
  };
  const embed = document.createElement('embed');
  embed.src = encodeURIComponent(key) + '.swf';
  embed.type = 'application/x-shockwave-flash';
  embed.setAttribute('width','100%'); embed.setAttribute('height','100%');
  stage.append(embed);
  const script = document.createElement('script');
  script.src = 'https://unpkg.com/@ruffle-rs/ruffle';
  const timer = window.setTimeout(()=>showMessage('Player masih dimuat. Periksa koneksi atau coba lagi.',true),25000);
  script.onload = () => {
    window.clearTimeout(timer);
    status.hidden = true;
    fit();
  };
  script.onerror = () => {
    window.clearTimeout(timer);
    showMessage('Ruffle gagal dimuat. Periksa koneksi internet dan coba lagi.',true);
  };
  document.head.append(script);
})();
