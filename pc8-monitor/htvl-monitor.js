(() => {
  'use strict';
  const root = new URL('./', location.href);

  // Indonesian help is the default; ?lang=en preserves the original help XML.
  // Machine menus, codes, SWF and images are not changed.
  const useIndonesian = new URLSearchParams(location.search).get('lang') !== 'en';
  // The Flash text templates render when their stylesheet is loaded. Warm the original
  // text XML first so slow network requests do not leave the help field as "undefined".
  const textFiles = ["TXT_home.xml","TXT_operatorMode.xml","TXT_userMenu.xml","TXT_serviceIntro.xml","TXT_serviceMode.xml","TXT_settings.xml","TXT_global.xml","TXT_default.xml","TXT_abnormalityRecord.xml","TXT_abnormalityRecordAirco.xml","TXT_abnormalityRecordElec.xml","TXT_abnormalityRecordMech.xml","TXT_adjustment.xml","TXT_adjustmentATT.xml","TXT_adjustmentF.xml","TXT_adjustmentR.xml","TXT_adjustmentTravelSpeed.xml","TXT_aircoAC.xml","TXT_aircoAUTO.xml","TXT_aircoDirection.xml","TXT_aircoFan.xml","TXT_aircoOFF.xml","TXT_aircoTemp.xml","TXT_aircoVentilation.xml","TXT_autoDecel.xml","TXT_BATTAdjustment.xml","TXT_BATTAdjustment2.xml","TXT_BATTAdjustment3.xml","TXT_BATTAdjustment4.xml","TXT_BATTAdjustment5.xml","TXT_BATTAdjustment6.xml","TXT_BATTAdjustment7.xml","TXT_BATTAdjustment8.xml","TXT_BATTAdjustment9.xml","TXT_buzzerCancel.xml","TXT_cameraScreen.xml","TXT_clockAdjustment.xml","TXT_clockSMR.xml","TXT_cylinderCutout.xml","TXT_defaultAttachment.xml","TXT_defaultBreakerDetect.xml","TXT_defaultCamera.xml","TXT_defaultEcoDisplay.xml","TXT_defaultKeyOnMode.xml","TXT_defaultPassword.xml","TXT_defaultUnit.xml","TXT_demoMode.xml","TXT_economyAdjustment.xml","TXT_fuelConsumption.xml","TXT_komtraxSettings.xml","TXT_komtraxSettingsGPS.xml","TXT_komtraxSettingsSN.xml","TXT_komtraxSettingsTerminal.xml","TXT_languageAdjustment.xml","TXT_languageChoice.xml","TXT_maintenanceList.xml","TXT_maintenanceModeChange.xml","TXT_maintenanceRecord.xml","TXT_monitoringList.xml","TXT_noInjection.xml","TXT_passWord.xml","TXT_passWordStartup.xml","TXT_phoneNumber.xml","TXT_screenAdjustment.xml","TXT_serviceMessage.xml","TXT_speedModes.xml","TXT_userMessage.xml","TXT_washerButton.xml","TXT_wiperModes.xml","TXT_workingModes.xml"];
  const textUrls = new Set(textFiles.map(name => new URL('data/' + name, root).href));
  const textCache = new Map();
  const nativeFetch = window.fetch.bind(window);
  const stylesheetUrl = new URL('data/MP_txt.css', root).href;
  function cachedText(href) {
    if (!textCache.has(href)) {
      const original = new URL(href);
      const localized = new URL('ID_' + original.pathname.split('/').pop(), original);
      localized.searchParams.set('v', 'id-1');
      const source = useIndonesian ? localized.href : href;
      const pending = nativeFetch(source, {cache:'force-cache'}).catch(() => null).then(async response => {
        if ((!response || !response.ok) && source !== href) response = await nativeFetch(href, {cache:'force-cache'});
        if (!response?.ok) return null;
        const copy = response.clone();
        await response.arrayBuffer();
        return copy;
      }).catch(() => null);
      textCache.set(href, pending);
    }
    return textCache.get(href);
  }
  window.fetch = async (input, init) => {
    let href;
    try { href = new URL(input instanceof Request ? input.url : input, root).href; }
    catch { return nativeFetch(input, init); }
    const method = (init?.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
    if (method === 'GET' && textUrls.has(href)) {
      const response = await cachedText(href);
      if (response) return response.clone();
      textCache.delete(href);
    }
    const response = await nativeFetch(input, init);
    if (method === 'GET' && href === stylesheetUrl) {
      // Let Flash's XML.onLoad finish before the stylesheet's onLoad lays out text.
      await new Promise(resolve => setTimeout(resolve, 250));
    }
    return response;
  };
  let nextText = 0;
  const warmTexts = async () => {
    while (nextText < textFiles.length) {
      const href = new URL('data/' + textFiles[nextText++], root).href;
      await cachedText(href);
    }
  };
  // Work in parallel with the initial WebAssembly download, keeping requests bounded.
  for (let i = 0; i < 8; i++) void warmTexts();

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
      const runtime = window.RufflePlayer?.sources?.local ?? window.RufflePlayer?.newest?.();
      if (!runtime?.createPlayer) throw new Error('Pustaka Ruffle tidak ditemukan. Periksa folder ruffle.');
      const player = runtime.createPlayer();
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
