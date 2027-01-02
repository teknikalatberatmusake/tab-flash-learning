# PROMPT GEMINI STUDIO — HTVL: VIDEO TERPISAH, SIMULATOR SESUAI PRIORITAS BELAJAR (V3)

Implementasikan perubahan ini di project HTVL / TABMUSAKE Learning Center yang sedang aktif, berdasarkan ID subbab asli dan struktur yang sudah ada. Jangan buat proyek, bab, subbab, menu, atau simulator generatif baru. Ini menggantikan instruksi prioritas versi 1/2 sebelumnya.

## 1. Aturan utama
- Tahap Video (WATCH_VIDEO) khusus tayangan video; tahap Simulasi (SIMULASI) khusus eksplorasi animasi teknik/interaktif dan simulasi. Jangan memasukkan MP4 koleksi BTC ke simulator.
- Pengecualian: P2H/Daily Inspection, Periodic/Preventive Maintenance dan sertifikasi yang menggunakan simulator PC200-8. Pertahankan video yang merupakan bagian integral dari simulator itu, alur/menu/URL/mode-nya, dan navigasi aslinya. Jangan memecah atau memindahkan video internal preventive maintenance.
- Pustaka web sudah dipisahkan. Kini ada 212 aset SWF/GIF unik, 39 kelompok Simulasi, 256 pilihan animasi; 16 video MP4 unik, 7 subbab Video dan 20 penempatan. Angka penempatan lebih besar jika media digunakan pada beberapa subbab, bukan duplikat penyimpanan.
- Prioritaskan tujuan pembelajaran/TP: ketepatan isi materi, akurasi teknik, kesesuaian unit, langkah dari dasar ke lanjutan, interaktivitas/latihan, kelancaran perangkat dan kemudahan siswa. Bukan karena sumber Gemini atau animasi asli semata. Semua simulator lama yang sah tetap ada. Jangan menduplikasi simulator atau kartu subbab.
- Nama/ID mengikuti ZIP HTVL terakhir yang saya baca; audit versi aktif sebelum menerapkan. Jangan menganggap simulator di ZIP sama dengan versi yang sudah diperbarui (misalnya Transmisi). Jika simulator aktif terbaru terbukti lebih lengkap, benar, sesuai TP, dan memberi latihan lebih bernilai, prioritaskan simulator itu dengan alasan singkat. Jika belum dapat diverifikasi, ikuti rekomendasi tabel. Jangan mengarang simulator, spesifikasi atau isi yang tidak tersedia.
- Rekomendasi pertama hanya berlaku pada pembukaan baru, hormati pilihan valid sebelumnya saat siswa melanjutkan sesi.

## 2. Pemetaan simulator dan urutan awal
Base: https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/
URL satu kelompok: https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/?embed=1&topic=ID&v=3
Manifest animasi: https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/manifest.json
Registry rekomendasi: https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/htvl-integration-map.json

| Kelas | Subbab | ID | Pilihan animasi | Prioritas awal | Alasan pembelajaran |
|---|---|---|---:|---|---|
| X | Bearing (Bantalan) | `sub_bearing_element` | 1 | HTVL | Eksplorasi komponen dan latihan identifikasi bearing sebelum visual pelengkap. |
| X | Komponen Utama Engine | `sub_ri_akhir` | 4 | Animasi asli | Kenali mekanisme komponen engine secara konkret sebelum eksplorasi lain; jangan klaim animasi katup mencakup seluruh engine. |
| X | Komponen Utama Sistem Kelistrikan | `sub_comp_kelistrikan` | 4 | Animasi asli | Kenali relay, elektromagnet, indikator, dan potensiometer sebelum praktik merangkai. |
| X | Vernier Caliper | `sub_special_tools` | 6 | HTVL | Latihan membaca alat ukur sesuai ketelitian modul; animasi 0,1 mm sebagai ilustrasi, bukan pengganti 0,02 mm. |
| X | Micrometer | `sub_vernier_caliper` | 3 | HTVL | Latihan pengukuran dan pembacaan mikrometer lebih utama daripada demonstrasi saja. |
| X | Prinsip Dasar Pengukuran dengan Multitester | `sub_pressure_gauge` | 2 | HTVL | Identifikasi fungsi alat ukur dan setting pengukuran interaktif sebelum demonstrasi AVO analog. |
| X | Mengukur Tegangan, Arus, dan Hambatan | `sub_multitester` | 2 | HTVL | Praktik pengukuran tegangan, arus, hambatan dan evaluasi pembacaan. |
| XI | 3.1 Dasar & Prinsip Kerja Diesel Engine | `sub_eng_basic` | 8 | HTVL | Latihan siklus diesel empat langkah dan eksplorasi 3D, visual asli sebagai penguatan. |
| XI | 3.2 Komponen Utama Engine | `sub_eng_comp` | 4 | HTVL | Eksplorasi komponen engine secara menyeluruh; pertahankan semua tiga opsi komponen lama. |
| XI | 3.3 Cooling System | `sub_eng_cooling` | 4 | HTVL | Aliran sistem dan hubungan komponen, kemudian animasi water pump dan radiator cap. |
| XI | 3.4 Lubricating System | `sub_eng_lubrication` | 1 | HTVL | Konsep sirkulasi dan tekanan oli, lalu contoh sirkuit 6D170. |
| XI | 3.5 Fuel System | `sub_eng_fuel` | 18 | HTVL | Sistem bahan bakar secara utuh dulu, kemudian variasi feed pump dan injektor. |
| XI | 4.1 Prinsip Dasar Kelistrikan | `sub_el_prinsip` | 19 | Simulator khusus | Latihan rangkaian DC dengan PhET sebelum variasi animasi medan dan komponen. |
| XI | 4.2 Komponen Dasar Elektronika | `sub_el_electro` | 9 | HTVL | Eksperimen fungsi komponen elektronik, lanjut animasi individu. |
| XI | 4.4 Starting System | `sub_el_starting` | 9 | Animasi asli | Urutan prinsip starting, motor, switch, safety relay dan rangkaian sumber training; lanjut praktik HTVL. |
| XI | 6.1 Clutch (Kopling) | `sub_pt_clutch` | 5 | HTVL | Eksplorasi mekanisme engagement/disengagement dan latihan diagnosis; lanjut ilustrasi mekanik asli. |
| XI | 6.2 Transmisi | `sub_pt_transmission` | 11 | Animasi asli | Dasar aliran tenaga, perpindahan gigi, synchromesh dan planetary sebagai urutan awal; jika simulator HTVL terbaru terbukti lebih lengkap dan tepat, letakkan di urutan pertama. |
| XI | 6.3 Differential | `sub_pt_differential` | 11 | HTVL | Latihan kondisi lurus dan berbelok, eksplorasi 3D; lanjut jenis inter-wheel/inter-axle asli. |
| XI | 6.4 Steering System | `sub_pt_steering_wheel` | 20 | Animasi asli | Cakupan mekanisme steering, gearbox dan sirkuit unit lebih relevan daripada fallback valve generik; lanjut praktik HTVL. |
| XI | 6.5 Axle Shaft | `sub_pt_axle_shaft` | 3 | Animasi asli | Visual distribusi putaran ke axle; bukan pengganti pemeriksaan atau overhaul. |
| XI | 6.7 Brake System | `sub_pt_brake` | 26 | HTVL | Utamakan brake system wheel machine sesuai subbab; animasi dozer dan sistem lain hanya ilustrasi pendukung. |
| XI | 6.8 Wheel and Tire | `sub_pt_wheel_tire` | 4 | Animasi asli | Pengenalan struktur, ukuran, kode dan kontak ban. |
| XII | 5.1 Prinsip Dasar Sistem Hidrolik | `sub_hyd_prinsip` | 5 | HTVL | Eksperimen dasar tekanan/aliran sebelum contoh open/closed center. |
| XII | 5.3 Hydraulic Pump | `sub_hyd_pump` | 13 | HTVL | Pengenalan klasifikasi dan prinsip displacement, lalu animasi pompa asli dan video terpisah. |
| XII | 5.4 Control Valve | `sub_hyd_valves` | 13 | Animasi asli | Rujukan gerak valve dan sirkuit asli (check, relief, pilot, PPC); lanjut eksplorasi 3D HTVL yang tepat. |
| XII | 5.5 Hydraulic Motor | `sub_hyd_motor` | 1 | HTVL | Eksperimen hubungan aliran, putaran dan torsi, lalu contoh piston motor PC200-7. |
| XII | 5.6 Hydraulic Cylinder | `sub_hyd_cylinder` | 2 | HTVL | Latihan gerak aktuator, port dan aliran; animasi hoist HD785 sebagai contoh, video silinder sendiri. |
| XII | 5.7 Diagram Sirkuit Hidrolik | `sub_hyd_diagram` | 9 | Simulator khusus | Hyd-Simu untuk merakit dan menguji sirkuit; HTVL dan animasi OEM sebagai latihan/contoh lanjutan. |
| XII | 3.7 Common Rail Injection (CRI) | `sub_eng_cri` | 7 | Animasi asli | Aliran common rail dan injektor asli sebelum fungsi flow damper/pressure limiter. |
| XII | 6.11 Torqflow Drive System | `sub_pt_torque` | 6 | Animasi asli | Pelajari planetary, free wheel dan ECMV pada torqflow, lalu simulator gear umum untuk latihan. |
| XII | 4.6 Sistem Kontrol Elektrik & Elektronik | `sub_el_mekatronika` | 6 | Animasi asli | Contoh kontrol elektronik nyata seperti EDC/ECMV, kemudian simulator rangkaian yang sesuai. |
| XII | 4.9 Sistem Penerangan (Lightning System) | `sub_el_lightning` | 4 | Animasi asli | Fokus flasher, dimmer dan saklar lampu, lalu praktik rangkaian HTVL. |
| XII | 4.10 Electric Wiring Diagram | `sub_el_wiring_diagram` | 4 | Animasi asli | Simbol dan rangkaian asli sebelum praktik pembacaan/penyusunan wiring. |
| XI | 4.5 Charging System | `sub_el_charging` | 3 | Animasi asli | Prinsip charging dan rangkaian alternator sumber training, lanjut latihan interaktif HTVL. |
| XI | 4.3 Baterai (Aki) Alat Berat | `sub_el_battery` | 2 | HTVL | Struktur baterai, tegangan dan hubungan seri/paralel secara interaktif. |
| X | Gambar Simbol Elektrik | `sub_electric_wiring_x` | 1 | Animasi asli | Pahami simbol rangkaian listrik dasar terlebih dahulu; fallback elektro-hidrolik generik menjadi pelengkap. |
| XII | 4.8 Pre-Heating System | `sub_el_preheating` | 2 | Animasi asli | Sirkuit preheating langsung relevan dengan TP; simulator listrik umum hanya pendukung. |
| XII | 6.14 Undercarriage | `sub_pt_undercarriage` | 3 | HTVL | Eksplorasi struktur dan kerja undercarriage, lalu contoh pengukuran bushing/sprocket. |
| XII | 6.10 Torque Converter | `sub_pt_torque_converter` | 1 | Animasi asli | Free wheel sprag sebagai mekanisme pendukung torque converter, bukan penjelasan penuh seluruh converter; jika ada simulator lengkap yang tepat, dahulukan. |

Definisi:
- HTVL = letakkan simulator interaktif local-* yang benar-benar sesuai subbab sebagai pertama; Animasi Teknik Asli kedua; pilihan lama lainnya tetap di belakang menurut relevansi. Jika simulator HTVL tidak tersedia/tidak memadai, gunakan pilihan yang paling sesuai.
- Animasi asli = satu opsi "Animasi Teknik Asli" untuk satu ID dari registry; letakkan pertama, lalu simulator HTVL/interaktif sah sebagai latihan/eksplorasi berikutnya. Bila sumber asli hanya mencakup sebagian tujuan (Torque Converter, Axle Shaft, Komponen Engine), prioritaskan simulator aktif yang terverifikasi lebih menyeluruh bila tersedia.
- Simulator khusus = pada Prinsip Dasar Kelistrikan utamakan PhET Circuit Construction Kit DC: https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_en.html; pada Diagram Sirkuit Hidrolik utamakan Hyd-Simu: https://miguelcr85.github.io/Hyd-Simu/; kemudian HTVL serta Animasi Teknik Asli menurut keterkaitan. Jangan mengganti URL yang telah berfungsi.
- Untuk subbab yang belum punya simulator, gunakan Animasi Teknik Asli sebagai pilihan pertama/satu-satunya. Jangan menambah opsi fiktif.
- Pada setiap kelompok, isi animasi sudah dikelompokkan dari konsep dasar/prinsip hingga sirkuit/komponen lanjut. Semua pilihan tampil dalam satu pemutar, dengan tombol pemilih ringkas. Jangan pecah menjadi kartu terpisah.
- Perbaiki hasil getMergedSimulators(sm) secara idempotent. Gabungkan resource existing (linkSimulasi, simulators, linkModel3D, custom guru, fallback), cocokkan normalized URL, de-dupe hanya URL yang benar-benar sama; normalisasi parameter versi v/utm untuk path library saja namun jangan hilangkan topic/mode. Tambahkan satu URL library terbaru hanya untuk 39 ID tabel. Jangan hapus resource lama kecuali entri library versi 1/2 untuk sub_hyd_tank yang memang kini hanya berisi video; pertahankan local-hydraulic-tank-lab dan semua simulator Hydraulic Tank lain.
- Registry rekomendasi first harus menjadi sumber urutan visible dan initial activeSimulatorUrl; hindari fallback yang menimpa pilihan aktif. Jangan beri semua local-* label generik; pertahankan label yang membedakan fungsi. Untuk subbab tanpa registry, jangan ubah urutan lama, termasuk preventive maintenance, monitor panel, Forklift, PITSUSA, Final Drive dan sertifikasi.

## 3. Video BTC dipindahkan ke bagian Video yang sudah ada
Pemetaan:
| Kelas | Subbab | ID | Pilihan video tambahan |
|---|---|---|---:|
| XI | 6.2 Transmisi | `sub_pt_transmission` | 1 |
| XII | 5.3 Hydraulic Pump | `sub_hyd_pump` | 8 |
| XII | 5.4 Control Valve | `sub_hyd_valves` | 2 |
| XII | 5.5 Hydraulic Motor | `sub_hyd_motor` | 3 |
| XII | 5.6 Hydraulic Cylinder | `sub_hyd_cylinder` | 4 |
| XII | 6.11 Torqflow Drive System | `sub_pt_torque` | 1 |
| XII | 5.2 Hydraulic Tank | `sub_hyd_tank` | 1 |

File data: https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/htvl-video-map.json
URL video yang siap diputar langsung (bukan iframe YouTube atau URL halaman GitHub). Implementasikan registry statis dengan data berikut; tidak perlu menunggu Gemini mengambil resource dari internet.
```json
{
  "sub_pt_transmission": [
    {
      "label": "Transmisi planetary dua input searah",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-ec43dd65c853.mp4"
    }
  ],
  "sub_hyd_pump": [
    {
      "label": "Animasi gear pump",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-cf8dc3edc580.mp4"
    },
    {
      "label": "Gear pumps",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-2348904a7b42.mp4"
    },
    {
      "label": "Vane pump",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-a2080f03a429.mp4"
    },
    {
      "label": "Piston pump",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-77eef807b6f1.mp4"
    },
    {
      "label": "Gear pump dan motor 1",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-19bbffcb8719.mp4"
    },
    {
      "label": "Gear pump dan motor 2",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-0dce9e94120b.mp4"
    },
    {
      "label": "Fungsi pompa A4VG",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-b6508b09de37.mp4"
    },
    {
      "label": "Pembongkaran pompa A4VG",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-4a03900a64d5.mp4"
    }
  ],
  "sub_hyd_valves": [
    {
      "label": "Bypass valve filter",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-d10f88161986.mp4"
    },
    {
      "label": "Quick drop valve",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-b74eeb753eb5.mp4"
    }
  ],
  "sub_hyd_motor": [
    {
      "label": "Gear pump dan motor 1",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-19bbffcb8719.mp4"
    },
    {
      "label": "Gear pump dan motor 2",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-0dce9e94120b.mp4"
    },
    {
      "label": "Hydraulic piston motor",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-90458d16867f.mp4"
    }
  ],
  "sub_hyd_cylinder": [
    {
      "label": "Single acting cylinder",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-a478a83b49a2.mp4"
    },
    {
      "label": "Double acting cylinder",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-72260db13ceb.mp4"
    },
    {
      "label": "Double acting telescoping cylinder",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-432c6fb7b661.mp4"
    },
    {
      "label": "Cushion cylinder",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-83df9f095cec.mp4"
    }
  ],
  "sub_pt_torque": [
    {
      "label": "Transmisi planetary dua input searah",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-ec43dd65c853.mp4"
    }
  ],
  "sub_hyd_tank": [
    {
      "label": "Bypass valve filter",
      "url": "https://teknikalatberatmusake.github.io/tab-flash-learning/htvl-animation-library/packs/btc-video-d10f88161986.mp4"
    }
  ]
}
```

Implementasi yang wajib:
1. Tambahkan data video ke `subMaterial.videos` / `linkVideo` melalui jalur merge kurasi existing (src/data/videoContentRegistry.ts: CANONICAL_VIDEO_MAPPINGS, mergeSubMaterialVideos, applyCanonicalVideoMigration, getVideoLearningGuide). Pada ZIP, VideoStageView membaca subMaterial.videos dan linkVideo serta guide.directVideoUrl/directVideoMime. Jangan menambah halaman Video baru. Jika memakai registry terpisah, pastikan merge dipakai baik pada data awal maupun custom/persisted curriculum dan tidak hilang saat sinkronisasi.
2. Setiap entry BTC memiliki guide berdasarkan subbab yang benar, judul Indonesia, source "Koleksi Pelatihan BTC", directVideoUrl sama dengan URL aktual, directVideoMime "video/mp4", isExternalResource false, dan tujuan belajar/3 poin observasi yang benar sesuai judul; jangan menebak spesifikasi atau narasi yang tidak diperiksa. Video hasil konversi tidak memiliki audio; tulis keterangan secara wajar.
3. VideoStageView.tsx yang sudah ada harus memakai cabang native HTML5 <video controls playsInline preload="metadata"> dengan URL langsung dan MIME video/mp4, bukan iframe eksternal, download, atau YouTube embed. buildVideoEmbedUrl untuk direct MP4 harus tetap null, carikan guide direct; fallback hanya jika error, tidak membuka tab lain otomatis. Jaga video YouTube dan Vimeo lama tetap berfungsi dengan renderer lama. Hanya satu video aktif diputar/diunduh sesuai pilihan; hentikan dan unmount saat mengganti subbab/tahap. Jangan autoplay seluruh playlist, jangan menggandakan progres atau XP.
4. Pertahankan semua video lama yang valid, urutkan berdasarkan relevansi: konsep/prinsip dulu, operasi/komponen berikutnya, disassembly/perawatan terakhir. Tambahkan BTC sebagai pilihan di daftar Video yang sama (bukan label "Simulator"). Dedup URL/aset identik per subbab, tidak menghapus video guru. Penggunaan aset sama pada subbab berbeda dibolehkan jika relevan.
5. Cek sub_hyd_tank: Bypass valve filter hanya masuk Video; simulator Hydraulic Tank existing tetap ada. Cek sub_hyd_cylinder: empat video silinder masuk Video; Simulasi tetap memuat dua animasi hoist beserta simulator HTVL. Cek sub_hyd_pump: delapan video di Video, 13 animasi asli di Simulasi, simulator lama tetap. Cek sub_pt_transmission: satu video planetary di Video, 11 animasi asli di Simulasi plus simulator lama jika ada.
6. Pengecualian preventive maintenance: jangan melakukan pemisahan otomatis terhadap video di dalam simulator P2H / periodic (URL pc200-maintenance/?embed=1&mode=p2h atau &mode=periodic), terutama sub_maint_daily, sub_maint_periodic, sub_op_daily_inspection, sub_op_excavator_p2h, sub_eng_periodic_service dan bagian sertifikasi. Pertahankan model/versi, jalur dan bahasa asli. Jangan memindahkan video dari simulator tersebut ke daftar Video.

## 4. Rendering simulasi di HTVL (pertahankan integrasi web)
ModulViewer menggunakan rawEffectiveSimulatorUrl, effectiveSimulatorUrl, isClassicTabFlashSim, isResponsiveControlValveFrame, isDedicatedResponsiveEmbed, getDefaultSimulatorZoom. Buat pemeriksaan spesifik pathname /tab-flash-learning/htvl-animation-library/ yang mendahului kondisi generic tab-flash-learning (termasuk kondisi Control Valve). Untuk URL library gunakan responsive iframe baru atau adaptasi ResponsiveExternalSimEmbed.tsx, bukan TabFlashSimulatorEmbed.tsx yang memakai natural stage 1040x840 / auto transform. Set zoom default 1, jangan 0.5 yang digunakan simulator Flash klasik. Pastikan setiap pilihan local-* lama tetap ke renderer lama.
Untuk subbab yang memiliki default khusus (misal Prinsip Kelistrikan, Diesel Engine dan Diagram Hidrolik), jangan biarkan fallback URL menimpa activeSimulatorUrl library; prioritas URL pilihan valid terlebih dahulu. Pertahankan fallback dan mode khusus lama ketika dipilih.
Buat komponen seperti AnimationLibraryEmbed dengan iframe width 100%, height 100%, allow="fullscreen; autoplay", allowFullScreen, loading="lazy", title yang deskriptif, referrerPolicy="strict-origin-when-cross-origin". Bila memakai sandbox, izinkan scripts dan same-origin agar Ruffle WASM dan range fetch berjalan; jangan izinkan popups atau top-navigation. Hanya host tepercaya (teknikalatberatmusake.github.io) dan path library spesifik. Jangan merekonstruksi SWF atau mengambil file dari D:. Jangan memanggil download otomatis. Jangan mengizinkan akses kredensial HTVL atau token lewat URL.
Renderer hanya mount iframe saat actionType === SIMULASI dan opsi library aktif. Unmount saat ganti subbab/opsi agar player lama tidak terus berjalan. Jangan mengubah isi iframe cross-origin. Parent gunakan ukuran dinamis, min-height: 0, min-width: 0, flex: 1, tanpa transform scale, tanpa fixed 1040x840; layar penuh mengisi viewport hingga 100dvh. Tidak ada dua toolbar fullscreen besar (gunakan kontrol parent yang kompak, kontrol internal untuk mengganti animasi). Pada HP portrait hindari scroll horizontal halaman, tombol pilihan internal boleh bergulir; landscape gunakan stage terbesar dengan footer minimal. Gunakan fallback fullscreen overlay untuk perangkat yang tidak mendukung Fullscreen API dan kembalikan tampilan saat keluar.
Pastikan loading/error mempunyai tombol coba lagi, bukan buka tab eksternal otomatis. Di dalam library ada tombol pemilihan animasi, dropdown, prev/next, ulangi, fullscreen. Tidak perlu membuat kontrol baru untuk setiap animasi; menjaga single iframe, yang memilih dan memuat file saat diperlukan.

## 5. Acceptance tests wajib
- Cocokkan seluruh 39 ID Simulasi dan 7 ID Video; tidak ada bab/subbab baru. Pastikan daftar Animasi Teknik Asli maksimum satu pada setiap subbab terpetakan. Tidak ada MP4 BTC di Simulasi. Tidak ada iframe library kosong untuk Hydraulic Tank.
- Verifikasi pilihan pertama menurut tabel atau alasan penggantian yang nyata pada versi HTVL aktif. Uji minimal Starting, Charging, Transmisi, Differential, Brake, Control Valve, Hydraulic Pump, PhET, Hyd-Simu, CRI dan Undercarriage. Semua simulator lama tetap dapat dipilih.
- Uji pelanggan Video: putar MP4 asli BTC di VideoStageView, pindah video, kembali, fullscreen, jalur YouTube/Vimeo lama, simpan progress dan aktivitas. Uji 390x844, 844x390, tablet, desktop, light/dark.
- Regression test monitor, Daily Inspection/P2H, Periodic/Preventive Maintenance, sertifikasi, Final Drive, forklift, PITSUSA, progress, bank soal, quiz, Firebase, audio/modul, custom guru. Jangan ubah sistem XP atau catatan belajar siswa.
- Build/typecheck, cek console, laporkan urutan simulator yang sebenarnya dipilih dan alasannya per subbab, lokasi video tambahan, status uji dan kendala. Jangan klaim selesai jika hanya menu/link muncul tetapi media tidak berjalan.
