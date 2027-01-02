# HTVL Animation Library — V3

Simulasi: 212 media unik, 39 kelompok, 256 pilihan. Video: 16 aset MP4 unik pada 7 subbab dengan 20 penempatan, lihat [htvl-video-map.json](htvl-video-map.json). Video BTC tidak lagi berada dalam pilihan Simulasi. P2H/Periodic Service tetap paket simulator asli. Aset lama dipertahankan; file MP4 tetap online.

[PROMPT GEMINI STUDIO](GEMINI-STUDIO-PROMPT.md) · [Pemetaan dan prioritas simulator](htvl-integration-map.json).

| Kelas | Subbab | ID | Pilihan | Prioritas | Alasan |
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
