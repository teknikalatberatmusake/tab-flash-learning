# PROMPT GEMINI STUDIO - INTEGRASI ANIMASI TEKNIK HTVL
Implementasikan sekarang di project HTVL / TABMUSAKE Learning Center yang sedang terbuka. Gunakan kode dan struktur yang telah ada. Jangan membuat proyek baru, bab, subbab, ataupun simulasi generatif baru. Semua animasi sudah dikonversi menjadi satu pemutar web berbasis Ruffle/HTML5 (SWF, GIF dan video MP4), dan dihosting di GitHub Pages. Semua tombol pilihan ada di dalam pemutar per subbab; jangan memecah menjadi puluhan kartu simulator.

## A. URL siap pakai dan pemetaan resmi
BASE_URL = https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/
URL tiap subbab = BASE_URL + '?embed=1&topic=' + encodeURIComponent(subMaterial.id)
Contoh Transmisi: https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/?embed=1&topic=sub_pt_transmission
Manifest: https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/manifest.json (sudah tersedia; hanya untuk referensi, bukan perlu mengunduh semua media).
Jangan memakai URL lokal, path D:, file .exe, atau SWF langsung. Nama dan ID subbab di bawah berasal dari src/data/courses.ts ZIP HTVL tanggal 2 Januari 2027. Verifikasi ID dan judul terhadap versi aktif; apabila tidak cocok, jangan membuat subbab baru, catat dan pertahankan materi tersebut.
Ada 40 kelompok subbab dengan 276 pilihan. Koleksi lama dan BTC telah digabung tanpa duplikat file identik. Setiap kelompok punya satu URL saja.

| Kelas | TP | Subbab (judul asli) | ID tetap | Pilihan |
|---|---|---|---|---|
| KELAS X | - | Bearing (Bantalan) | `sub_bearing_element` | 1 |
| KELAS X | 4.1 | Komponen Utama Engine | `sub_ri_akhir` | 4 |
| KELAS X | 4.5 | Komponen Utama Sistem Kelistrikan | `sub_comp_kelistrikan` | 4 |
| KELAS X | 6.2 | Vernier Caliper | `sub_special_tools` | 6 |
| KELAS X | 6.3 | Micrometer | `sub_vernier_caliper` | 3 |
| KELAS X | 7.1 | Prinsip Dasar Pengukuran dengan Multitester | `sub_pressure_gauge` | 2 |
| KELAS X | 7.2 | Mengukur Tegangan, Arus, dan Hambatan | `sub_multitester` | 2 |
| KELAS XI | 3.1 | 3.1 Dasar & Prinsip Kerja Diesel Engine | `sub_eng_basic` | 8 |
| KELAS XI | 3.2 | 3.2 Komponen Utama Engine | `sub_eng_comp` | 4 |
| KELAS XI | 3.3 | 3.3 Cooling System | `sub_eng_cooling` | 4 |
| KELAS XI | 3.4 | 3.4 Lubricating System | `sub_eng_lubrication` | 1 |
| KELAS XI | 3.5 | 3.5 Fuel System | `sub_eng_fuel` | 18 |
| KELAS XI | 4.1 | 4.1 Prinsip Dasar Kelistrikan | `sub_el_prinsip` | 19 |
| KELAS XI | 4.2 | 4.2 Komponen Dasar Elektronika | `sub_el_electro` | 9 |
| KELAS XI | 4.4 | 4.4 Starting System | `sub_el_starting` | 9 |
| KELAS XI | 6.1 | 6.1 Clutch (Kopling) | `sub_pt_clutch` | 5 |
| KELAS XI | 6.2 | 6.2 Transmisi | `sub_pt_transmission` | 12 |
| KELAS XI | 6.3 | 6.3 Differential | `sub_pt_differential` | 11 |
| KELAS XI | 6.4 | 6.4 Steering System | `sub_pt_steering_wheel` | 20 |
| KELAS XI | 6.5 | 6.5 Axle Shaft | `sub_pt_axle_shaft` | 3 |
| KELAS XI | 6.7 | 6.7 Brake System | `sub_pt_brake` | 26 |
| KELAS XI | 6.8 | 6.8 Wheel and Tire | `sub_pt_wheel_tire` | 4 |
| KELAS XII | 5.1 | 5.1 Prinsip Dasar Sistem Hidrolik | `sub_hyd_prinsip` | 5 |
| KELAS XII | 5.3 | 5.3 Hydraulic Pump | `sub_hyd_pump` | 21 |
| KELAS XII | 5.4 | 5.4 Control Valve | `sub_hyd_valves` | 15 |
| KELAS XII | 5.5 | 5.5 Hydraulic Motor | `sub_hyd_motor` | 4 |
| KELAS XII | 5.6 | 5.6 Hydraulic Cylinder | `sub_hyd_cylinder` | 6 |
| KELAS XII | 5.7 | 5.7 Diagram Sirkuit Hidrolik | `sub_hyd_diagram` | 9 |
| KELAS XII | 3.7 | 3.7 Common Rail Injection (CRI) | `sub_eng_cri` | 7 |
| KELAS XII | 6.11 | 6.11 Torqflow Drive System | `sub_pt_torque` | 7 |
| KELAS XII | 4.6 | 4.6 Sistem Kontrol Elektrik & Elektronik | `sub_el_mekatronika` | 6 |
| KELAS XII | 4.9 | 4.9 Sistem Penerangan (Lightning System) | `sub_el_lightning` | 4 |
| KELAS XII | 4.10 | 4.10 Electric Wiring Diagram | `sub_el_wiring_diagram` | 4 |
| KELAS XI | 4.5 | 4.5 Charging System | `sub_el_charging` | 3 |
| KELAS XI | 4.3 | 4.3 Baterai (Aki) Alat Berat | `sub_el_battery` | 2 |
| KELAS X | 1.3 | Gambar Simbol Elektrik | `sub_electric_wiring_x` | 1 |
| KELAS XII | 4.8 | 4.8 Pre-Heating System | `sub_el_preheating` | 2 |
| KELAS XII | 6.14 | 6.14 Undercarriage | `sub_pt_undercarriage` | 3 |
| KELAS XII | 6.10 | 6.10 Torque Converter | `sub_pt_torque_converter` | 1 |
| KELAS XII | 5.2 | 5.2 Hydraulic Tank | `sub_hyd_tank` | 1 |

Perhatian: ID lama tidak selalu bermakna sesuai nama ID. sub_special_tools = Vernier Caliper, sub_vernier_caliper = Micrometer, sub_pressure_gauge = Prinsip Dasar Pengukuran dengan Multitester. Jangan mencocokkan menggunakan kata yang terkandung dalam ID. Video BTC diberi label Video, bukan simulator interaktif; hanya dimuat saat dipilih, tanpa mengubah simulator Gemini. Jangan memasukkan animasi jangka sorong 0,1 mm ke materi seolah-olah 0,02 mm; di kelompok Vernier Caliper animasi contoh 0,1 mm dilabeli jelas, pertahankan simulator ketelitian yang telah ada.
Untuk topik seperti axle shaft, starting system, CRI, sensor dan wiring, animasi merupakan ilustrasi konsep/komponen spesifik, bukan seluruh unit atau latihan troubleshooting. Pertahankan konteks sumber Scania, Komatsu PC200-7, HD785, United Tractors dan materi umum; jangan mengklaim sebagai PC200-8 jika bukan.

## B. Satu entri utama, simulator lama tetap ada
Buat registry statis baru misalnya src/data/animationLibraryRegistry.ts menggunakan daftar ID berikut, bukan menambah subbab:
```ts
export const ANIMATION_LIBRARY_BASE = 'https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/';
export const ANIMATION_LIBRARY_TOPIC_IDS = new Set<string>([
  'sub_bearing_element',
  'sub_ri_akhir',
  'sub_comp_kelistrikan',
  'sub_special_tools',
  'sub_vernier_caliper',
  'sub_pressure_gauge',
  'sub_multitester',
  'sub_eng_basic',
  'sub_eng_comp',
  'sub_eng_cooling',
  'sub_eng_lubrication',
  'sub_eng_fuel',
  'sub_el_prinsip',
  'sub_el_electro',
  'sub_el_starting',
  'sub_pt_clutch',
  'sub_pt_transmission',
  'sub_pt_differential',
  'sub_pt_steering_wheel',
  'sub_pt_axle_shaft',
  'sub_pt_brake',
  'sub_pt_wheel_tire',
  'sub_hyd_prinsip',
  'sub_hyd_pump',
  'sub_hyd_valves',
  'sub_hyd_motor',
  'sub_hyd_cylinder',
  'sub_hyd_diagram',
  'sub_eng_cri',
  'sub_pt_torque',
  'sub_el_mekatronika',
  'sub_el_lightning',
  'sub_el_wiring_diagram',
  'sub_el_charging',
  'sub_el_battery',
  'sub_electric_wiring_x',
  'sub_el_preheating',
  'sub_pt_undercarriage',
  'sub_pt_torque_converter',
  'sub_hyd_tank'
]);
export function getAnimationLibraryUrl(id: string): string | undefined {
  return ANIMATION_LIBRARY_TOPIC_IDS.has(id)
    ? ANIMATION_LIBRARY_BASE + '?embed=1&topic=' + encodeURIComponent(id)
    : undefined;
}
```
Integrasikan registry ke data tampilan sehingga setiap ID tersebut terdeteksi memiliki resource Simulasi termasuk yang saat ini belum mempunyai linkSimulasi. Jalankan migrasi non-destruktif saat membaca INITIAL_COURSES/courses.ts dan saat membaca custom/persisted curriculum. Jangan mengubah quiz IDs, ATP, shadow ID, moduleLinks, videos, linkPdf, linkModel3D, autentikasi, Firestore, data progress atau sertifikasi. Jangan menghapus resource lama atau mengganti isi simulator lokal.
Untuk subbab terpetakan:
- pilihan pertama / default: simulator interaktif bawaan Gemini (local-*) apabila tersedia, label "Simulator Interaktif HTVL"; pertahankan komponen, URL, fungsi, dan interaktivitas asli. Jika ada beberapa local-*, pilih simulator utama yang sudah berlaku sebagai opsi pertama.
- pilihan kedua: "Animasi Teknik Asli" dengan satu URL kelompok dan tombol pemilihan animasi di dalam satu iframe, bukan satu URL/kartu untuk masing-masing animasi.
- pilihan berikutnya: semua simulator lokal tambahan, simulator eksternal/manual dan custom guru yang sebelumnya tersedia, dengan label lama jika bermakna. Jika tidak ada local-* tetapi terdapat simulator lama yang berfungsi, pertahankan simulator lama tersebut sebagai opsi pertama dan Animasi Teknik Asli sebagai opsi kedua. Jika sama sekali belum ada simulator lain, Animasi Teknik Asli menjadi opsi pertama dan satu-satunya. Jangan membuat opsi kosong atau simulator fiktif.
- Dedup berdasarkan URL persis atau kanonik, jangan menyatukan URL yang punya topic berbeda.
- Jika ada pilihan siswa lama yang sah pada draft yang tersimpan, hormati pilihan lama ketika melanjutkan; pada pembukaan baru gunakan Simulator Interaktif HTVL buatan Gemini sebagai default apabila tersedia; jika tidak, ikuti fallback urutan opsi di atas. Jangan memuat iframe animasi sampai siswa memilih opsi Animasi Teknik Asli.
- Jangan mengganti subbab yang tidak terdapat dalam registry, termasuk Monitor Panel PC200-8, P2H, Periodic Service, PITSUSA, simulator Forklift, Hyd-Simu dan Final Drive yang sudah tersedia.
- Pada satu subbab, tampilkan pemilih utama yang ringkas (segmented atau dua tombol/tab). Bila lebih dari dua, daftar kecil pilihan lainnya. Jangan tampilkan semua 276 pilihan pada halaman subbab.

## C. Tangani jalur rendering yang benar
Saya sudah membaca src/components/ModulViewer.tsx versi ZIP: fungsi getMergedSimulators(sm) menggabungkan getCustomSimulators, linkSimulasi, simulators, linkModel3D, fallback. Untuk ID terpetakan, urutkan simulator local-* utama yang sah sebagai entri pertama, tambahkan registry Animasi Teknik Asli sebagai entri kedua, lalu pertahankan semua pilihan sebelumnya tanpa menambah filter penghapusan. Jika tidak ada local-*, gunakan urutan fallback pada bagian B. Jangan mengubah filter legacy untuk topik lain. Pastikan subbab yang semula kosong (mis. sub_pt_transmission, sub_pt_axle_shaft, sub_pt_wheel_tire, sub_eng_cri) juga memunculkan kartu Simulasi melalui hasSimulationResource / materialVisualRegistry / SiswaPanel dan semua counter terkait, tanpa mengubah catatan XP.
ModulViewer menggunakan rawEffectiveSimulatorUrl, effectiveSimulatorUrl, isClassicTabFlashSim, isResponsiveControlValveFrame, isDedicatedResponsiveEmbed, getDefaultSimulatorZoom. Buat pemeriksaan spesifik pathname /tab-flash-learning/htvl-animation-library/ yang mendahului kondisi generic tab-flash-learning (termasuk kondisi Control Valve). Untuk URL library gunakan responsive iframe baru atau adaptasi ResponsiveExternalSimEmbed.tsx, bukan TabFlashSimulatorEmbed.tsx yang memakai natural stage 1040x840 / auto transform. Set zoom default 1, jangan 0.5 yang digunakan simulator Flash klasik. Pastikan setiap pilihan local-* lama tetap ke renderer lama.
Untuk subbab yang memiliki default khusus (misal Prinsip Kelistrikan, Diesel Engine dan Diagram Hidrolik), jangan biarkan fallback URL menimpa activeSimulatorUrl library; prioritas URL pilihan valid terlebih dahulu. Pertahankan fallback dan mode khusus lama ketika dipilih.
Buat komponen seperti AnimationLibraryEmbed dengan iframe width 100%, height 100%, allow="fullscreen; autoplay", allowFullScreen, loading="lazy", title yang deskriptif, referrerPolicy="strict-origin-when-cross-origin". Bila memakai sandbox, izinkan scripts dan same-origin agar Ruffle WASM dan range fetch berjalan; jangan izinkan popups atau top-navigation. Hanya host tepercaya (teknikalatberatmusake.github.io) dan path library spesifik. Jangan merekonstruksi SWF atau mengambil file dari D:. Jangan memanggil download otomatis. Jangan mengizinkan akses kredensial HTVL atau token lewat URL.
Renderer hanya mount iframe saat actionType === SIMULASI dan opsi library aktif. Unmount saat ganti subbab/opsi agar player lama tidak terus berjalan. Jangan mengubah isi iframe cross-origin. Parent gunakan ukuran dinamis, min-height: 0, min-width: 0, flex: 1, tanpa transform scale, tanpa fixed 1040x840; layar penuh mengisi viewport hingga 100dvh. Tidak ada dua toolbar fullscreen besar (gunakan kontrol parent yang kompak, kontrol internal untuk mengganti animasi). Pada HP portrait hindari scroll horizontal halaman, tombol pilihan internal boleh bergulir; landscape gunakan stage terbesar dengan footer minimal. Gunakan fallback fullscreen overlay untuk perangkat yang tidak mendukung Fullscreen API dan kembalikan tampilan saat keluar.
Pastikan loading/error mempunyai tombol coba lagi, bukan buka tab eksternal otomatis. Di dalam library ada tombol pemilihan animasi, dropdown, prev/next, ulangi, fullscreen. Tidak perlu membuat kontrol baru untuk setiap animasi; menjaga single iframe, yang memilih dan memuat file saat diperlukan.

## D. Jangan mengganggu HTVL yang berjalan
Pertahankan semua fungsi, progres, skor, sertifikat, Firebase rules, bank soal, audio, video, modul, custom guru, layout terang/gelap, pencarian, dan tombol pintasan yang sudah ada. Gunakan bahasa Indonesia dan identitas HTVL. Jangan menambahkan materi/fitur yang tidak diminta. Jangan secara otomatis memberi nilai/XP karena iframe berhasil load; completion tetap mekanisme HTVL yang sudah ada.

## E. Acceptance tests wajib sebelum menyatakan selesai
1. Uji seluruh 40 ID registry; cocokkan kelas, judul, jumlah pilihan, dan URL. Jika terdapat simulator Gemini, pastikan Simulator Interaktif HTVL benar-benar menjadi pilihan pertama/default, Animasi Teknik Asli pilihan kedua, dan hanya ada satu entri Animasi Teknik Asli pada pemilih simulator HTVL. Uji fallback apabila tidak terdapat simulator Gemini.
2. Uji sub_pt_transmission (12 pilihan dalam iframe), sub_pt_clutch, sub_pt_differential, sub_hyd_pump, sub_hyd_cylinder, sub_eng_basic, sub_el_prinsip, sub_special_tools, sub_vernier_caliper. Uji halaman tanpa simulator sebelumnya, dengan simulator local, dengan simulator external dan custom guru.
3. Uji pada HP portrait 390x844, landscape 844x390, tablet dan desktop, light/dark. Pastikan tombol di dalam iframe dapat dipakai, animasi berjalan, fullscreen masuk dan keluar, tak ada tab download/blank, dan tidak ada potongan stage.
4. Berpindah Simulator Interaktif HTVL -> Animasi Teknik Asli -> kembali, pastikan simulator lama tetap berfungsi dan progres/draft tersimpan sesuai perilaku yang sudah ada. Uji reload dan navigasi cepat.
5. Regression test subbab monitor panel, Daily Inspection/P2H, Periodic Service, sertifikasi, Hyd-Simu, final drive, simulator Forklift dan PITSUSA. Mereka tidak boleh berubah akibat registry ini.
6. Lakukan typecheck/build, cek kesalahan konsol dan cek jumlah subbab sebelum/sesudah tetap identik. Laporkan daftar lokasi berhasil, pilihan lama yang dipertahankan, kendala kompatibilitas sumber, dan status pengujian nyata. Jangan mengklaim selesai jika hanya iframe kosong atau menu belum muncul.

