(() => {
  'use strict';
  const root = new URL('./', location.href);
  const stage = document.querySelector('#stage');
  const host = document.querySelector('#simulator');
  const loading = document.querySelector('#loading');
  const message = document.querySelector('#message');
  const retry = document.querySelector('#retry');
  const restart = document.querySelector('#restart');
  const fullscreen = document.querySelector('#fullscreen');
  const status = document.querySelector('#status');
  let run = 0;
  if (new URLSearchParams(location.search).get('embed') === '1') document.body.classList.add('embedded');
  const updateParent = (state, details = {}) => {
    if (parent !== window && document.referrer) {
      const origin = new URL(document.referrer).origin;
      if (origin === location.origin) parent.postMessage({source:'htvl-pc8',state,...details},origin);
    }
  };
  async function boot() {
    const id = ++run;
    restart.disabled = true; retry.hidden = true; loading.hidden = false; loading.classList.remove('error');
    message.textContent = 'Memuat monitor panel.'; status.textContent = 'Menyiapkan mesin simulator';
    stage.replaceChildren(); updateParent('loading');
    try {
      if (!window.RufflePlayer?.newest) throw new Error('Pustaka Ruffle tidak ditemukan. Periksa folder ruffle.');
      const player = window.RufflePlayer.newest().createPlayer();
      stage.appendChild(player);
      await player.ruffle().load({
        url: new URL('swf/simulator.swf',root).href,
        base: root.href,
        autoplay: 'on',
        unmuteOverlay: 'visible',
        allowScriptAccess: false,
        allowNetworking: 'internal',
        letterbox: 'on',
        splashScreen: false
      });
      if (id !== run) return;
      loading.hidden = true; status.textContent = 'Siap - sentuh tombol pada monitor.';
      updateParent('ready');
    } catch (err) {
      if (id !== run) return;
      loading.classList.add('error'); message.textContent = 'Simulator belum dapat dimuat. Periksa koneksi dan aset HTVL.';
      status.textContent = 'Gagal memuat mesin simulator'; retry.hidden = false; console.error('[HTVL PC8]',err);
      updateParent('error');
    } finally { if(id === run) restart.disabled = false; }
  }
  restart.addEventListener('click',boot); retry.addEventListener('click',boot);
  fullscreen.addEventListener('click',async () => {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) await (document.exitFullscreen?.() || document.webkitExitFullscreen?.());
      else if (host.requestFullscreen) await host.requestFullscreen();
      else if (host.webkitRequestFullscreen) host.webkitRequestFullscreen();
      else status.textContent='Layar penuh tidak tersedia; putar perangkat ke landscape.';
    } catch (e) { status.textContent='Layar penuh tidak diizinkan; gunakan landscape.'; }
  });
  document.addEventListener('fullscreenchange',()=>{fullscreen.textContent=document.fullscreenElement?'Keluar layar penuh':'Layar penuh';});
  boot();
})();
