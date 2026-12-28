---
doc: catalog/S5-ai-guide (PATCH rev 0.2 → 0.3)
induk: AI Guide (kode A)
rev: 0.3
tanggal: 2026-11-26
status: Usulan (belum diperiksa Hisyam)
sumber-dibaca: catalog/S5-ai-guide rev 0.2; guide/05-ai-guide rev 0.1; usulan penyempurnaan D1–D4 (lampiran percakapan 2026-11-26, disetujui penanya sebagai acuan); PANDUAN_GUIDE_DEVELOPER §3, §6, §7
kesiapan: Bersyarat (Q-29a, Q-04, Q-30, Q-55, Q-57; Q-30 dan Q-55 menghalangi peluncuran, bukan pembangunan)
---

# 0. Cara pakai
Patch ini ditempel ke `catalog/S5-ai-guide.md` rev 0.2. Bagian yang tidak disebut di sini tetap sama. Semua isi berstatus **Usulan**: penanya menyetujuinya di chat, tetapi identitas penanya tidak dapat diverifikasi, jadi baru Final setelah Hisyam mencatatnya di decision log.

# 1. Daftar perubahan

| Patch | Lokasi | Perubahan | Dasar |
|---|---|---|---|
| S5P-01 | §0 tabel D1–D5 | Tambah kolom "Status catat": D1, D3 = siap dicatat; D2, D4 = keputusan bersyarat dengan titik tinjau | Lampiran, bagian "Yang saya sarankan" |
| S5P-02 | E.2 A-02 FR03 | N = 3 pasangan [Asumsi]; batas ukuran request ditetapkan bersamaan dengan N | D1 |
| S5P-03 | E.1 A-01 FR05, FR08; §4 | Saklar `show_hard_stale`; pembedaan per jenis fakta; Q-57 default dikukuhkan | D4 |
| S5P-04 | E.1 A-01 FR baru FR24, FR25 | Larangan "buka sekarang" dari jam hard_stale; arahan hubungi tempat untuk jam/harga DATA LAMA | D4 |
| S5P-05 | E.1 §5 | AC-A01-15..18 | D4 |
| S5P-06 | E.1 §9 Uji | Uji pemahaman label 5–10 narasumber; uji tautan peta di tiga platform | D3, D4 |
| S5P-07 | E.1 §8 NFR-lokal | NFR-L-AI-05 (saklar default aman) | D4 |
| S5P-08 | G | Q-57 diperbarui; Q-56 diperjelas; Q-59 baru | D2, D4 |
| S5P-09 | H.2 butir 5 | P-08b diganti P-08c (Google dulu, OTP kedua, titik tinjau Minggu 2) | D2 |
| S5P-10 | H.2 | Hutang baru: S4 (W-03), lembar OB-3, uji K2/K3/K5 | D2, D3, D4 |
| S5P-11 | I.3 | Rancangan catatan keputusan diperbarui | Semua |
| S5P-12 | Changelog | Entri 0.3 | — |

# 2. Blok pengganti

## S5P-01: §0, ganti tabel keputusan
| ID | Keputusan | Klasifikasi | Status catat (usulan ke Hisyam) |
|---|---|---|---|
| D1 | Konteks multi-giliran stateless di server; N = 3 | Dapat dibalik | **Catat sekarang** |
| D2 | AI Guide hanya untuk akun; kunci kuota `user_ref`; Google login dulu, email OTP kedua | Sebagian sulit dibalik (PDP, Q-55) | **Bersyarat**: titik tinjau akhir Minggu 2 dan uji friksi K2/K3/K5 |
| D3 | Tautan Google Maps (Maps URLs) dari koordinat listing; API = Q-58 | Dapat dibalik | **Catat sekarang** |
| D4 | Jawaban sebagian: klaim lolos + nilai DB berlabel, diperketat lima pengaman | Dapat dibalik (lewat saklar) | **Bersyarat**: uji pemahaman label sebelum demo; Q-57 |
| D5 | Q-42, 50, 52, 53, 54 memakai default G | Dapat dibalik | Catat sekarang |

## S5P-02: E.2 A-02 FR03 (ganti)
| FR03 | Konteks dikirim klien tiap request: paling banyak **N = 3** pasangan {teks pertanyaan, `listing_id`} [Asumsi: cukup untuk rujukan "yang tadi" dan "kalau yang itu?", sekaligus menekan biaya dan permukaan injeksi lewat konteks; validasi: set uji multi-giliran; pemilik: Hisyam], tanpa teks jawaban sebelumnya. Batas ukuran request [Belum ditetapkan] **ditetapkan dalam perubahan konfigurasi yang sama dengan N**, bukan belakangan. Server memvalidasi `listing_id` ∈ listing `published`, memperlakukan teks konteks sebagai input tidak tepercaya (A-13, uji injeksi). Pasangan ke-4 dan seterusnya dibuang dari yang tertua. | Must | Tes |

## S5P-03: E.1 A-01 FR05 dan FR08 (ganti), §4 Kesegaran (ganti)
| FR05 | Perilaku fakta `hard_stale` diatur saklar konfigurasi **`show_hard_stale`**. **true** (perilaku D4): nilai aktif terakhir boleh tampil hanya di blok "Data tercatat" berlabel DATA LAMA dan tanggal, tidak pernah jadi dasar rekomendasi, dan menambah entri `stale_data` (FR23). **false** (perilaku audit AUD-03): `hard_stale` diperlakukan sebagai tidak ada data (`refused_stale`). Mengganti nilai saklar tidak memerlukan perubahan kode. Umur melebihi batas tampil (Q-57) → `refused_stale` di kedua mode. Fakta yang belum pernah ada = `no_data`. | Must | Tes kedua nilai saklar |
| FR08 | Renderer server (I-2, I-9): (a) sumber dan tanggal dari DB untuk klaim lolos; (b) blok "Data tercatat dari direktori (bukan jawaban AI)" untuk tiap `requested_fact_key` × listing terpilih yang tak tercakup klaim lolos, dengan label kesegaran dari template i18n; (c) label **dibedakan per kelompok fakta** (lihat §4); (d) soft-stale diberi peringatan. Angka, jam, harga dari template (NFR-I18N-03). | Must | Tes renderer |

**Kesegaran (ganti butir di §4):**
- TTL jam dan harga 30/90 hari; kenyamanan fisik dan halal 180/365 hari [Asumsi, NFR-DATA-01]. Semua konfigurasi. Alamat dan koordinat tidak kedaluwarsa otomatis.
- Kelompok fakta untuk label hard_stale [Usulan; pemetaan `fact_definitions` → kelompok ada di konfigurasi]:
  - **Cepat berubah** (jam, harga): label DATA LAMA menonjol, ditambah arahan "hubungi tempat ini lebih dulu" (kontak listing bila ada, US-45).
  - **Lambat berubah** (kenyamanan fisik: tangga, tempat duduk, toilet): label "perlu dicek ulang" disertai tanggal, tanpa arahan wajib.
  - **Halal**: diperlakukan sebagai cepat berubah [Usulan tambahan penyusun: status sertifikasi bisa habis masa berlaku; aturan sertifikasi diverifikasi ke sumber resmi].
- Batas umur tampil = **2× hard TTL** per kelompok [Asumsi: mencegah nilai sangat tua tampil; validasi: rekap ketidakcocokan OB-3; pemilik: Hisyam] (Q-57).
- Konflik dengan AUD-03 dan NFR-DATA-01 tetap tercatat (KS5-12). Saklar `show_hard_stale = false` mengembalikan perilaku audit.

## S5P-04: E.1 A-01 FR baru
| FR24 | Pernyataan "buka sekarang", "sudah tutup", atau sejenisnya hanya boleh berasal dari jam `fresh` atau `soft_stale`. Jam `hard_stale` tidak pernah dipakai untuk menyimpulkan status buka saat ini, termasuk di filter W-03 "buka sekarang" (S4). Bila hanya ada jam hard_stale, jawaban menampilkan jam berlabel DATA LAMA (bila saklar true) dan menyatakan status buka saat ini tidak diketahui. | Must | Tes unit + set uji emas |
| FR25 | Blok DATA LAMA untuk kelompok cepat berubah wajib memuat arahan menghubungi tempat, dari template i18n, bukan teks LLM. Bila listing tidak punya kontak, arahan berbunyi umum ("pastikan langsung di lokasi") [teks final Belum ditetapkan]. | Must | Tes renderer |

## S5P-05: E.1 §5, tambah AC
```gherkin
Scenario: AC-A01-15 saklar show_hard_stale mati
  Given show_hard_stale=false dan fakta jam buka aktif melewati hard TTL
  When pengguna bertanya jam buka
  Then outcome=refused_stale, tidak ada nilai jam tampil, entri stale_data tercatat

Scenario: AC-A01-16 tidak menyimpulkan buka sekarang dari data lama
  Given satu-satunya jam buka listing berstatus hard_stale
  When pengguna bertanya "sekarang buka?"
  Then jawaban tidak menyatakan buka atau tutup
  And menyebut status saat ini tidak diketahui, menampilkan jam berlabel DATA LAMA bila saklar aktif, dan arahan menghubungi tempat

Scenario: AC-A01-17 label per kelompok fakta
  Given fakta harga hard_stale dan fakta "ada tangga" hard_stale, keduanya di bawah batas tampil
  When keduanya ditampilkan
  Then harga berlabel DATA LAMA dengan arahan hubungi tempat
  And fakta tangga berlabel "perlu dicek ulang" dengan tanggal, tanpa arahan wajib

Scenario: AC-A01-18 melewati batas umur tampil
  Given fakta jam aktif berumur lebih dari 2x hard TTL
  When ditanya
  Then outcome=refused_stale di kedua nilai saklar
```

## S5P-06: E.1 §9 Uji, tambah
- **Uji pemahaman label (D4):** tunjukkan satu jawaban berlabel DATA LAMA ke 5–10 narasumber sebelum demo; catat apakah mereka paham angka itu belum dicek ulang. Hasil = [Data-internal] dengan n dan tanggal; sekaligus data untuk H-05. Bila banyak yang salah paham [ambang Belum ditetapkan], matikan `show_hard_stale`.
- **Uji tautan peta (D3):** buka `map_link` di Android, iOS, dan desktop sebelum demo. Dokumen resmi menyebut perilaku menyesuaikan platform [Fakta-primer, cuplikan, dicek 2026-11-26], tetapi belum dicoba di perangkat nyata.

## S5P-07: E.1 §8, tambah NFR-lokal
- NFR-L-AI-05 ⚑: bila `show_hard_stale` tidak terkonfigurasi, nilainya **false** (perilaku audit yang lebih aman) [Usulan tambahan penyusun; selaras fail-closed NFR-L-AI-03].

## S5P-08: G, ganti/tambah baris
| ID | Pertanyaan | Status dan default | Klasifikasi |
|---|---|---|---|
| Q-56 | Login penguji saat demo | Default: akun Google penguji disiapkan lebih dulu; cadangan: video alur lengkap (dok. §17). Dipakai juga sebagai jalur turun bila titik tinjau Minggu 2 gagal (D2) | Dapat dibalik |
| Q-57 | Batas umur tampil dan tafsir "data nyata paling lama" | Default [Asumsi]: 2× hard TTL per kelompok fakta. **Tafsir "nilai aktif `current_marker=1`, bukan riwayat" masih menunggu konfirmasi Hisyam** | Dapat dibalik |
| Q-59 (baru) | Ambang friksi login yang memicu tinjau ulang D2 | Default [Asumsi]: lebih dari separuh peserta uji gagal menyelesaikan "masuk lalu bertanya satu hal"; alasan: ambang awal kasar; validasi: uji prototipe K2/K3/K5; pemilik: Hisyam. Alternatif bila terpicu: tamu berkuota sangat kecil (sebelumnya ditolak) | Dapat dibalik |

## S5P-09: H.2 butir 5, ganti P-08b dengan P-08c (siap tempel ke prompt S2)
```
Rilis (R0 direvisi, keputusan masuk D2, Usulan bersyarat): R0 = (a) login admin/kurator/tim inti: AK-01 varian admin, a = email, b = Google; (b) AK-01 varian pengguna untuk AI Guide: **Google login lebih dulu** (tanpa email transaksional); email OTP dikerjakan kedua, hanya bila waktu cukup atau uji K2/K3 menunjukkan pengguna sasaran tidak punya akun Google [Hipotesis]; WhatsApp = R1 (K-1); (c) AK-03 peran R0: admin, kurator, editor, pengguna (visitor); (d) hapus akun pengguna dan data terkait (hak PDP) masuk R0. Sesi anonim wisatawan DIHAPUS dari R0; direktori publik tetap tanpa sesi. AK-02 (profil) tetap R1: tidak ada nama tampilan, foto, negara, atau preferensi aksesibilitas di server pada R0.
Scope Google minimal: hanya identitas yang dibutuhkan untuk membentuk user_ref; tanpa nama dan foto bila memungkinkan [verifikasi teknis].
Syarat layanan: 18+ sebagai default sampai Q-55 dijawab ahli hukum [verifikasi ke ahli hukum; PP 33/2026 Fakta-sekunder].
Titik tinjau berwaktu: bila login pengguna belum berjalan di akhir Minggu 2, jangan menunda demo; turun ke cadangan Q-56 (akun Google penguji + video alur).
Pemblokir: Q-37 (metode login admin dan pengguna); Q-55 (sulit dibalik, ahli hukum); Q-56; Q-59. Q-38 diganti D2.
Cek tambahan: kuota awal akun baru dan batas pembuatan akun per jaringan (AD-02) [angka Belum ditetapkan]; email transaksional R0 hanya bila OTP admin atau OTP pengguna dikerjakan (S10, P-11).
```

## S5P-10: H.2, tambah hutang
8. **S4 (W-03):** filter "buka sekarang" hanya memakai jam fresh/soft_stale (FR24). Masukkan ke T2 W-03 saat S4 dikerjakan.
9. **Lembar OB-3:** tambah kolom "pin cocok dengan lokasi sebenarnya (ya/tidak/geser ± m)". Koordinat salah = tautan peta salah (D3).
10. **Panduan uji K2/K3/K5:** tambah tugas "masuk lalu bertanya satu hal" (Q-59). Di K5-08 (QR hotel), catat friksi login terpisah dari minat perantara agar tidak ditafsirkan "perantara tidak tertarik".
11. **Konfigurasi:** daftar kunci baru `show_hard_stale`, pemetaan kelompok fakta, `context_max_pairs = 3`, batas ukuran request.

## S5P-11: I.3, ganti baris D1–D4
| Keputusan | Dasar bukti | Asumsi dan validasi | Alternatif ditolak | Ketidaksepakatan | Pemicu tinjau ulang |
|---|---|---|---|---|---|
| D1 stateless, N = 3 | I-8, KV-12 | N = 3 cukup [Asumsi; set uji multi-giliran] | Konteks di server; satu giliran | Tidak ada | Q-30 selesai dan retensi aktif |
| D2 AI hanya untuk akun, Google dulu | AUD-04 (kuota per IP menghukum NAT) | Login tidak menghambat [Hipotesis; uji K2/K3/K5, Q-59] | Tamu berkuota kecil | Tercatat di §0 rev 0.2 (beban R0, PDP, friksi) | Akhir Minggu 2 tanpa login jalan; Q-59 terpicu; hasil Q-55 |
| D3 tautan Google Maps | Maps URLs tanpa kunci [Fakta-primer, cuplikan, 2026-11-26] | Koordinat OB-3 akurat (kolom pin); tautan berjalan di 3 platform | API Routes/Places sekarang; tolak rute | Tidak ada | Q-58 terpenuhi; pin salah di OB-3 |
| D4 data lama berlabel, diperketat | Dok. §10.2; data nyata lebih berguna [Hipotesis] | Pengguna paham label [uji 5–10 narasumber]; 2× hard TTL [Asumsi] | Fallback total (audit), tetap tersedia lewat saklar | Tercatat (US-32) | Uji label gagal → saklar false; Q-57 |

## S5P-12: Changelog
| Rev | Tanggal | Perubahan |
|---|---|---|
| 0.3 | 2026-11-26 | Penyempurnaan D1–D4: N = 3; saklar `show_hard_stale` (default false); label per kelompok fakta; FR24–25; AC-A01-15..18; NFR-L-AI-05; Q-56, Q-57 diperbarui, Q-59 baru; P-08c (Google dulu, titik tinjau Minggu 2); hutang S4/OB-3/K5 |

# 3. Lint mandiri
| Butir | Hasil |
|---|---|
| ID baru melanjutkan nomor tertinggi (FR24–25, AC-A01-15..18, NFR-L-AI-05, Q-59) | Lolos |
| Tidak ada Usulan tertulis Final | Lolos |
| Angka berlabel (N = 3, 2× TTL, ambang separuh = Asumsi dengan alasan, validasi, pemilik) | Lolos |
| Persyaratan baru di luar sumber | Ditandai: default `show_hard_stale = false` dan halal sebagai "cepat berubah" adalah Usulan tambahan penyusun |
| Konflik dilaporkan | KS5-12 tetap terbuka (D4 vs AUD-03); saklar mengurangi, tidak menghapus, konfliknya |
