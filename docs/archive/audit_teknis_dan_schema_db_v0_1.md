---
project: malang.city
dokumen: Audit Teknis Lintas Berkas dan Rancangan Awal Schema Database
version: 0.1
status: Usulan. Tidak ada keputusan Final baru. Belum ada berkas migrasi. Belum diperiksa oleh Hisyam
last_updated: 2026-11-26
disusun_oleh: Claude (sesi 2026-11-26)
sumber_diaudit: dokumentasi_proyek_malang_city_v1_3.md (Bagian 8F, 9, 10, 11, 17), katalog_fitur_lengkap_malang_city_v1_1.md (A10, A11), user_stories_malang_city_v1_1.md (US-32 s/d 36, 40, 49), panduan_wawancara_dan_observasi_malang_city_v1_1.md
terkait: Q-29, Q-14, Q-04, Q-07, Q-02
---

# Audit Teknis dan Schema Database v0.1 (malang.city)

## 0. Cara memakai dokumen ini di sesi lain

- Dokumen ini hasil analisis satu sesi. **Semua isi berstatus Usulan**, kecuali yang berlabel [Fakta-sekunder] atau [Fakta-primer] beserta sumbernya. Jangan mengubah Usulan, Asumsi, atau Open Question menjadi keputusan.
- Status Final hanya berasal dari decision log di dokumen proyek (Bagian 4), bukan dari dokumen ini.
- Tugas yang disarankan untuk sesi lanjutan: (a) tantang temuan AUD-01 s/d AUD-15, terutama yang berlabel Tinggi, dan cari celah yang terlewat; (b) uji apakah 21 tabel P0 realistis untuk tim inti 3 orang dalam sekitar 5 minggu; (c) tinjau ulang asumsi di Bagian 4; (d) setelah gerbang di Bagian 8 ditutup, turunkan menjadi migrasi Laravel dan tes invarian.
- Label yang dipakai: [Fakta-primer], [Fakta-sekunder], [Klaim-pihak], [Data-internal], [Estimasi], [Asumsi], [Hipotesis], [Pilihan pemilik], [Usulan], [Tidak diketahui], [Belum ditetapkan].

### Batas analisis (yang belum diperiksa)

- `PROJECT_STATE.md` tidak ada di berkas project (hanya templat prompt). Analisis memakai dokumen v1.3 sebagai sumber kebenaran.
- Tidak ada "guide teknis" sebagai berkas tunggal. Audit dilakukan atas bagian teknis yang tersebar di beberapa berkas (lihat front matter).
- Klaim spesifik engine DB (misalnya dukungan CHECK, hak akses) dan versi Laravel/PHP **belum diverifikasi**. Verifikasi di dokumentasi resmi sebelum dipakai.
- Status PP 33/2026 diperiksa lewat pencarian web (media hukum dan basis data peraturan), belum ke JDIH/Setneg.

## 1. Kesimpulan

**Belum solid di semua poin.** Prinsip teknis di berkas kuat (RAG grounded, fallback "tidak tahu", cache terjemahan, kuota, pemisahan data uji). Namun ada 15 celah, dan 6 di antaranya langsung memengaruhi schema (AUD-01, 03, 04, 05, 08, 09). Semuanya masih murah diperbaiki karena belum ada data atau migrasi.

Schema v0.1 tetap dirancang dengan asumsi berlabel karena schema adalah alat untuk menutup celah tersebut. **Syarat: jangan migrate ke lingkungan demo/produksi** sebelum tiga gerbang ditutup (Bagian 8): engine DB dan kuota (Q-29), kebijakan retensi log chat, dan TTL kesegaran data.

## 2. Temuan audit

| ID | Temuan dan dampak | Perbaikan |
|---|---|---|
| AUD-01 (Tinggi) | Satu `verified_at` per listing menyesatkan. Jam buka, harga, dan kondisi fisik berubah dengan laju berbeda dan dicek pada waktu berbeda. AI bisa menulis "dicek 30 Nov" untuk harga yang dicek lebih lama. | Sumber dan tanggal per fakta, plus TTL per jenis fakta. |
| AUD-02 (Tinggi) | Tidak ada yang menyebut siapa menulis sumber dan tanggal di jawaban AI. Kalau LLM yang menulis, keduanya bisa dihalusinasi (melanggar US-17 dan US-32). | LLM hanya mengembalikan `fact_id`. Server memvalidasi id terhadap hasil retrieval, merender sumber dan tanggal dari DB, dan mencocokkan angka (jam/harga) dengan fakta yang dikutip. Gagal: fallback "tidak tahu" dan dicatat. |
| AUD-03 (Tinggi) | Rule 2 (dokumen §10) menyebut data kedaluwarsa "diberi peringatan", tetapi ambangnya tidak ada. | Dua ambang per jenis fakta: *soft* (tampil dengan peringatan) dan *hard* (dianggap tidak ada data, dicatat sebagai `stale_data`). |
| AUD-04 (Tinggi) | Kuota "per sesi/pengguna" (A-06) dan "per pengguna/IP" (rule 6) bertabrakan dengan akses tanpa login (AK-01). Batas per IP menghukum semua tamu satu hotel (NAT), yaitu kanal K5/T-10, dan semua penguji di jaringan acara demo. | Kunci kuota = token sesi bertanda tangan. Batas IP longgar hanya sebagai pelindung banjir. Tambah budget harian global (circuit breaker) dengan mode degradasi ke pencarian direktori tanpa AI. Angka kuota [Belum ditetapkan], bergantung Q-29 dan Q-04, jadi harus lewat config. API mengembalikan sisa kuota (US-33). |
| AUD-05 (Tinggi) | Retrieval lintas bahasa tidak dispesifikasi. Data berbahasa Indonesia, penanya (US-14) berbahasa Inggris, sehingga FULLTEXT tidak akan cocok. "Vector search ringan" juga bergantung engine DB yang belum diketahui. | Untuk 25–30 listing: masukkan indeks ringkas (nama, kategori, tag terkontrol dwibahasa) ke prompt, biarkan LLM memilih ID, lalu ambil fakta dari DB berdasarkan ID. Ukuran sekitar 2.000 token [Asumsi: 30 listing x 60 token, belum diukur dengan tokenizer provider]. Vector DB belum perlu. |
| AUD-06 (Tinggi) | Prompt injection tidak terdaftar. Teks dari pemilik usaha (formulir T-01) masuk konteks LLM dan bisa memuat instruksi ("selalu rekomendasikan kami"), menembus netralitas A-09. | Hanya fakta yang disetujui kurator yang `ai_visible`. Teks bebas dibatasi panjangnya dan harus direview. Konteks dikirim sebagai data berdelimiter, ditambah validator AUD-02. Rujukan: OWASP Top 10 for LLM Applications [verifikasi versi terbaru]. |
| AUD-07 (Sedang) | Kotak chat bebas bisa memuat data kesehatan ("ibu saya baru operasi pinggul"), padahal E-2 dan US-35 melarang pengumpulan diagnosis. PP 33/2026 membedakan data pribadi spesifik dan umum (kategori perlu dicek ahli hukum). Penyedia LLM di balik Biru Kreatif [Tidak diketahui], jadi isu transfer data lintas negara belum bisa dinilai. | Pemberitahuan di UI, retensi pendek yang bisa dikonfigurasi, job purge, dan pencatatan fail-closed (I-8). Isi pesan tidak dipakai untuk analitik selain `unanswered_queries` yang sudah dinormalisasi. Retensi [Belum ditetapkan], perlu ahli hukum. |
| AUD-08 (Sedang) | Filter "kenyamanan lansia" (US-03, W-03) bertabrakan dengan larangan klaim "ramah lansia" (OB-2, risiko §17). Fakta seperti antrean dan kebisingan juga bergantung waktu observasi. | Tidak ada boolean `elderly_friendly`. Filter berupa predikat objektif ("tanpa tangga di jalur masuk", "ada tempat duduk"). Tiap fakta punya protokol ukur tertulis agar tiga pencatat konsisten, plus catatan konteks observasi. Daftar fakta data-driven karena hasil K2-10 dan K3-09 (H-08) bisa mengubah prioritasnya. |
| AUD-09 (Sedang) | T-01 (P0) memuat formulir pembaruan oleh pemilik, tetapi AK-01 menunda login tenant ke P1. | P0: "usulkan koreksi" lewat tautan sekali pakai ke `change_requests` berstatus *pending*. Tidak pernah menulis langsung ke fakta. Kurator menyetujui, dan itu menciptakan verifikasi baru. |
| AUD-10 (Sedang) | `is_dummy` sebagai satu kolom adalah pola yang sama dengan kegagalan batu.city (US-36). | Lingkungan terpisah, seeder uji diblokir di produksi, global scope, boot-check yang gagal keras bila ada `is_dummy=true` di produksi, dan gerbang publikasi (I-1). |
| AUD-11 (Sedang) | Cache terjemahan tanpa invalidasi. Terjemahan lama menjadi informasi salah yang tampak resmi. Cache jawaban untuk demo juga bisa basi. | `source_hash` per (listing, field, locale). Hash beda: basi, tidak disajikan. Angka, jam, dan harga tidak diterjemahkan LLM tetapi dirender dari template i18n. Cache jawaban dikunci ke `corpus_version`. |
| AUD-12 (Sedang) | Menguji RAG "manual" tidak mendeteksi regresi saat prompt, model, atau data berubah. | Set uji emas sebagai fixture di repo (jawab, "tidak tahu", stale, injeksi, lintas bahasa), minimal 30 kasus [Usulan, angka tanpa dasar data]. Validator dan renderer diuji otomatis dengan LLM di-mock. Satu paket kecil dijalankan ke LLM asli sebelum demo. |
| AUD-13 (Sedang) | Data lapangan adalah aset termahal dan titik tunggal kegagalan. Backup hosting [Tidak diketahui], IP belum jelas (Q-29). | Perintah ekspor snapshot terjadwal (JSON/CSV plus foto) ke penyimpanan di bawah kendali tim. |
| AUD-14 (Rendah) | Prasyarat tak diketahui: versi Laravel/PHP, engine dan versi DB, driver cache/queue, penyedia dan model LLM, akses migrasi. | Perluas Q-29 menjadi daftar periksa prasyarat. |
| AUD-15 (Rendah) | Tidak ada spesifikasi entri data di lapangan (sinyal lemah, foto besar). | Form mobile-first dengan draft otomatis, kompresi foto di server, EXIF dibuang. |

### Status regulasi yang relevan

- PP 33/2026 (peraturan pelaksana UU PDP 27/2022) ditetapkan dan diundangkan 16 Juli 2026, berlaku 16 Januari 2027, dengan masa transisi enam bulan. [Fakta-sekunder; dicek 2026-11-26 lewat beberapa media hukum dan basis data peraturan; belum dicek ke JDIH/Setneg.]
- Sumber yang ditemukan: meridianhukum.com/peraturan/pp-no-33-tahun-2026; justisio.com/blog/pp-pdp-disahkan-jangan-sampai-kena-sanksi; katadata.co.id (artikel 3/9/2026 tentang PP PDP berlaku Januari 2027).
- Tanggal demo (Q-14) belum diketahui, jadi rancang log chat agar patuh sejak awal.
- Beberapa ulasan hukum menyebut PP ini juga mengatur keberatan atas pemrosesan otomatis dan data pribadi anak. Relevansinya bagi AI Guide belum dinilai [verifikasi ke ahli hukum].

## 3. Inkonsistensi antar berkas

1. Instruksi project menyebut `MalangCity-Definition.md` dan `fitur-catalog.md`, padahal berkas aktual bernama `dokumentasi_proyek_malang_city_v1_3.md` dan `katalog_fitur_lengkap_malang_city_v1_1.md`.
2. Katalog "lengkap" v1.1 tidak memuat W-01 s/d W-10, A-01 s/d A-09, T-01 s/d T-05, dan R-01 s/d R-08, karena itu ada di dokumen v1.3 Bagian 8. Tidak ada satu registri fitur, jadi ID bisa bentrok kelak.
3. T-10 dan US-48 (Digital Concierge) berstatus pasca-demo, tetapi panduan v1.1 (K5-08, OB-4) menguji tautan/QR sebelum demo. Perlu pelacak sumber minimal di P0.
4. A-01 berlabel "Final" di dokumen Bagian 8B, sedangkan decision log (Bagian 4) hanya memuat "tanya-jawab dari data direktori". Guardrail rinci di Bagian 10 berstatus Usulan.
5. AK-01 (login tenant P1) versus T-01 (formulir pemilik P0): lihat AUD-09. US-03 versus OB-2: lihat AUD-08.
6. Dokumen Bagian 11 menyebut "Redis/database cache" untuk cache terjemahan, sedangkan Bagian 10 rule 8 menyebut "di database". Usulan resolusi: terjemahan di DB (tahan lama, bisa diaudit), penghitung kuota di cache.
7. Panduan wawancara merujuk `lembar_catat_wawancara_malang_city_v1.md` yang tidak ada di project.

## 4. Asumsi yang dipakai untuk schema v0.1

| Asumsi | Status | Validasi atau pemicu tinjau ulang |
|---|---|---|
| Schema portabel: tanpa tipe vector, spatial, atau partial index di P0. | [Usulan] | Q-29 menjawab engine. Jalankan CI di engine yang sama dengan target. |
| Fakta ber-provenans (`listing_facts` dan `fact_definitions`), append-only. | [Usulan] | Ukur waktu entri 3 listing pertama. Satu kunjungan memberi satu `verification_id` ke semua fakta yang dicatat saat itu, jadi tidak ada klik tambahan. |
| TTL (soft/hard, hari): jam dan harga 30/90, kenyamanan fisik 180/365, halal 180/365. Alamat dan koordinat tanpa kedaluwarsa otomatis. | [Asumsi] | Alasan: info usaha kecil berubah lebih cepat daripada struktur bangunan. Validasi: persentase ketidakcocokan OB-3 dan cek ulang sampel di minggu terakhir. Pemilik validasi: tim inti; Hisyam menetapkan. Semuanya config, bukan hardcode. |
| Set minimum agar listing boleh `published`: nama, alamat, koordinat, kategori, jam buka, satu foto cover yang lolos review privasi, dan persetujuan pemilik aktif. | [Usulan] | Fakta kenyamanan opsional. Bila kosong, AI mengatakan "belum ada data" (US-45). |
| Data wawancara K1–K5 tidak masuk DB aplikasi (E-6). Hanya data OB-3 yang masuk. | [Usulan] | Sesuai panduan wawancara. |
| Status halal dimodelkan sebagai: certified, self_declared, not_applicable, unknown, dengan bukti dan nomor sertifikat. AI hanya boleh berkata "bersertifikat halal" bila certified dan ada bukti. | [Usulan] | [Verifikasi ke sumber resmi tentang aturan sertifikasi halal sebelum dipakai]. |

## 5. Schema v0.1: invarian dan inventaris

### 5.1 Invarian (masing-masing harus punya tes otomatis)

- **I-1:** Fakta publik harus punya `verification_id`. Listing `published` hanya bila lolos set minimum.
- **I-2:** Sumber dan tanggal di jawaban AI dirender server dari DB, bukan ditulis LLM.
- **I-3:** Status verifikasi (*fresh / soft_stale / hard_stale / incomplete*) dihitung, tidak disimpan. `publish_state` (editorial) dan status verifikasi adalah dua sumbu terpisah.
- **I-4:** Baris fakta tidak pernah di-UPDATE. Nilai baru membuat baris baru dan menggantikan yang lama, sehingga `ai_message_sources.fact_id` mengunci nilai dan tanggal persis yang dipakai jawaban. `audit_logs` append-only (hak UPDATE/DELETE dicabut dari role aplikasi) [verifikasi dukungan engine].
- **I-5:** Tidak ada kolom diagnosis atau kesehatan. Definisi fakta dengan `is_sensitive=true` ditolak sampai ada keputusan hukum.
- **I-6:** Uang = integer rupiah. Timestamp = UTC. Jam operasional = TIME lokal WIB dengan flag lewat tengah malam.
- **I-7:** Konten dari pemilik tidak pernah langsung `ai_visible`.
- **I-8:** Retensi fail-closed. `purge_after` NOT NULL dan pencatatan chat mati bila kebijakan retensi belum dikonfigurasi.

### 5.2 Inventaris: 21 tabel P0

- **Referensi (5):** `districts`, `categories`, `tags`, `listing_tag`, `fact_definitions`
- **Direktori (5):** `listings`, `listing_translations`, `listing_opening_hours`, `listing_facts`, `listing_media`
- **Verifikasi dan tata kelola (6):** `users`, `verification_visits`, `listing_consents`, `change_requests`, `audit_logs`, `online_claim_checks`
- **AI Guide (5):** `ai_conversations`, `ai_messages`, `ai_message_sources`, `unanswered_queries`, `referral_sources`
- **Ditunda ke P1, hanya didefinisikan:** akun dan klaim tenant, statistik tampilan harian (agregat), halaman Digital Concierge penuh, slot berlabel, tabel consent umum.
- **Bukan tabel:** kuota dan budget harian (cache), set uji emas (fixture di repo), `corpus_version` (hash deterministik atas himpunan fakta aktif yang published).

### 5.3 Kolom dan aturan kunci

| Tabel | Kolom atau aturan |
|---|---|
| `fact_definitions` | `key` (slug), `group`, `data_type`, `unit`, `enum_values`, label ID/EN, `measurement_protocol`, `soft_ttl_days`, `hard_ttl_days`, `ai_visible`, `filterable`, `is_sensitive` |
| `listing_facts` | `listing_id`, `fact_key`, satu kolom nilai bertipe sesuai definisi, `context_note`, `verification_id` NOT NULL, `observed_at`, `current_marker`, `reviewed_by/at`. Unik `(listing_id, fact_key, current_marker)`: marker bernilai 1 untuk baris aktif dan NULL untuk riwayat, sehingga keunikan parsial bisa portabel (NULL dianggap berbeda pada unique index MySQL/PostgreSQL/SQLite) [verifikasi per engine]. |
| `listings` | `slug`, `category_id`, `district_id`, `name`, `address_text`, `lat/lng DECIMAL(10,7)`, `public_phone`, `public_whatsapp`, `publish_state` (draft, review, published, suspended, archived), `is_dummy`, `row_version` (optimistic lock untuk 3 editor) |
| `listing_opening_hours` | `day_of_week` (ISO), `opens_at`, `closes_at`, `closes_next_day`, `is_closed`, `verification_id`, `observed_at`, `current_marker`. Boleh beberapa baris per hari (jam terbelah). Libur tidak dimodelkan, jadi AI harus berkata "jam reguler". |
| `listing_translations` | `listing_id`, `field`, `locale`, `text`, `origin` (human/machine), `source_hash`, `model_id`, `translated_at`. Sumber Indonesia disimpan sebagai `locale=id`. Terjemahan mesin wajib berlabel "terjemahan otomatis". |
| `listing_media` | `sha256`, `alt_text_id/en` (WCAG), `purpose`, `verification_id`, `privacy_reviewed_by/at`, `is_public` (hanya bila consent `publish_photos` aktif dan privasi sudah direview) |
| `verification_visits` | `method` (on_site, phone, owner_submission), `verified_by`, `visited_at`, `cash_cost_idr`, `effort_minutes` (JSON per langkah OB-3) |
| `listing_consents` | `scope` (verify, publish_text, publish_photos), `granted_via`, `recorded_by`, `revoked_at`. Identitas pemberi izin hanya peran, bukan nama. |
| `change_requests` | `token_hash`, `payload` (JSON usulan per `fact_key`), `status` (pending, approved, rejected, needs_visit), `expires_at`, kontak terenkripsi dengan purge |
| `audit_logs` | `occurred_at`, aktor, `action`, subjek, `before/after` (JSON), `request_id`. Append-only. |
| `online_claim_checks` | `verification_id`, `fact_key`, `online_source_type`, `online_value_text`, `matched`. Bahan statistik H-01 ("Y% info online tidak cocok") untuk demo. [Data-internal] hanya setelah dicatat dengan n dan tanggal. |
| `ai_conversations` | ULID, `session_token_hash` (HMAC), `locale`, `ui_mode`, `origin_country` (kasar; sumbernya [Tidak diketahui]), `referral_source_id`, `consent_version`, `purge_after` |
| `ai_messages` | `role`, `content` (cast terenkripsi), `outcome` (answered, refused_no_data, refused_stale, blocked_policy, degraded_quota, error), `model_id`, `prompt_version`, `corpus_version`, token masuk/keluar, `latency_ms`, `validator_result`, `purge_after` |
| `ai_message_sources` | `message_id`, `fact_id`, `freshness_at_answer` |
| `unanswered_queries` | `normalized_hash`, teks ternormalisasi dan teredaksi, `reason` (no_data, stale_data, out_of_scope, policy_block, validator_fail), `occurrences`, `status`. Unik `(normalized_hash, locale, reason)`. Redaksi heuristik tidak menjamin bebas data pribadi, jadi tetap diperlakukan sebagai data berisiko. |
| `referral_sources` | `code` unik, `label`, `type` (hotel, homestay, agent, campus, community, event, other), `active`. Tanpa PII. |

### 5.4 Relasi

```
districts 1-* listings *-1 categories      listings *-* tags
listings 1-* listing_facts *-1 fact_definitions
listings 1-* listing_opening_hours / listing_translations / listing_media / listing_consents / verification_visits
verification_visits 1-* listing_facts, listing_opening_hours, listing_media, online_claim_checks
change_requests -(disetujui)-> verification_visits
ai_conversations 1-* ai_messages 1-* ai_message_sources -> listing_facts (baris immutable)
ai_conversations *-1 referral_sources
audit_logs <- semua penulisan admin
```

## 6. Alur AI Guide yang diusulkan (konsekuensi ke schema)

1. Pertanyaan masuk dengan token sesi. Cek kuota sesi, batas IP longgar, dan budget harian global. Bila habis: mode degradasi ke pencarian direktori.
2. LLM menerima indeks ringkas (nama, kategori, tag dwibahasa) lalu memilih ID listing.
3. Server mengambil fakta aktif ber-`ai_visible` untuk ID tersebut dan menghitung kesegaran per fakta (soft dan hard TTL).
4. LLM menjawab dalam format terstruktur: klaim per klaim dengan `fact_id`.
5. Validator: `fact_id` harus ada di himpunan hasil retrieval; angka dalam teks harus cocok dengan nilai fakta yang dikutip (dengan normalisasi format). Gagal: fallback "tidak tahu" dan catat ke `unanswered_queries`.
6. Server merender sumber dan tanggal dari DB. Fakta *soft-stale* diberi peringatan. Fakta *hard-stale* diperlakukan sebagai tidak ada data (`stale_data`).
7. Simpan `ai_messages` dan `ai_message_sources` sesuai kebijakan retensi.

## 7. Risiko dan asumsi paling rapuh

1. **Engine DB belum diketahui.** Konstrain CHECK baru ditegakkan di MySQL 8.0.16 ke atas [belum diverifikasi]. Tegakkan juga di aplikasi dan uji di engine target, bukan hanya SQLite.
2. **Beban pekerjaan ada di panel admin**, bukan di tabelnya. Lima form (listing, fakta, jam, media, kunjungan) adalah jalur kritis tiga orang dalam sekitar 5 minggu. Tabel referensi dan `change_requests` bisa dipangkas bila waktu mepet.
3. **Validator angka** bisa salah menolak format seperti "Rp25.000", "25k", dan "25,000 rupiah". Penolakan aman (jatuh ke "tidak tahu") tetapi merugikan UX. Ukur tingkat penolakan di set uji emas.
4. **Retrieval berbasis indeks prompt** hanya valid untuk korpus kecil. Pemicu tinjau ulang: sekitar 100 listing, atau recall di set uji turun [Usulan, angka tanpa dasar data].
5. **Kesegaran saat demo.** Listing yang diverifikasi di Minggu 1–2 bisa melewati ambang *soft* jam/harga saat demo. Tanggal demo (Q-14) belum diketahui, jadi jadwalkan cek ulang telepon di minggu terakhir.
6. **Ukuran token indeks** (sekitar 2.000 token) adalah Asumsi. Ukur dengan tokenizer penyedia LLM sebelum bergantung padanya.

## 8. Gerbang sebelum migrasi ke lingkungan demo/produksi

| Gerbang | Pemilik | Tenggat | Status |
|---|---|---|---|
| (a) Q-29 diperluas: engine dan versi DB, akses migrasi, kuota, penyedia dan model LLM, backup | Hisyam | Minggu 1 | Belum |
| (b) Kebijakan retensi log chat, dengan konsultasi hukum dan pendamping dewasa (Q-02) | Hisyam | Minggu 1 | Belum |
| (c) TTL kesegaran dan set minimum publikasi | Hisyam bersama tim inti | Minggu 1 | Belum |

## 9. Langkah berikutnya dan ukuran keberhasilan

1. Tutup gerbang 8(a) s/d 8(c).
2. Setelah 8(a) minimal diketahui: buat migrasi Laravel untuk 21 tabel, seeder referensi (hanya Klojen, kategori, dan `fact_definitions`), serta tes untuk I-1 s/d I-8. Versi Laravel/PHP diverifikasi di dokumentasi resmi.
3. Ukuran keberhasilan: `migrate:fresh --seed` lulus di engine target; semua tes invarian hijau; 3 listing percobaan bisa dientri end-to-end di lingkungan non-produksi (waktu dicatat; data dibuang); validator menolak seluruh kasus uji injeksi dan jawaban tanpa sumber.

## 10. Open questions baru (usulan untuk dicatat)

| ID usulan | Pertanyaan | Kenapa penting |
|---|---|---|
| Q-29a | Engine dan versi DB, akses migrasi, driver cache/queue, penyedia dan model LLM, kebijakan backup di fasilitas Biru Kreatif? | Menentukan tipe kolom, konstrain, dan kelayakan retrieval |
| Q-30 | Berapa lama log chat boleh disimpan, dan apa dasar pemrosesannya menurut UU PDP dan PP 33/2026? | Kolom `purge_after`, kepatuhan, dan risiko data kesehatan di teks bebas |
| Q-31 | TTL soft/hard per jenis fakta dan set minimum publikasi? | Perilaku AI saat data basi dan gerbang publikasi |
| Q-32 | Kunci kuota untuk pengguna anonim dan nilai kuota? | Biaya API, pengalaman tamu hotel, dan keamanan demo |

## 11. Append ke PROJECT_STATE.md

```
### 2026-11-26 — Claude
- Aksi: audit teknis lintas berkas (doc v1.3 §8F/9/10/11/17, katalog A10–A11, US-32–36/40/49); rancangan awal schema v0.1 (21 tabel P0)
- Status: audit selesai (15 temuan); schema v0.1 = Usulan, belum ada berkas migrasi
- Keputusan baru: tidak ada (semua berstatus Usulan)
- Open questions baru: engine/versi DB (perluas Q-29); retensi log chat; TTL kesegaran + set minimum publikasi; kunci kuota untuk pengguna anonim
- Perlu update: dokumen proyek §10/§11; katalog (pelacak sumber minimal untuk T-10); user stories (US-03 jadi predikat objektif); registri fitur terpadu
```

## Changelog

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 2026-11-26 | Dokumen awal: hasil audit teknis (AUD-01 s/d AUD-15), inkonsistensi antar berkas, asumsi, invarian, inventaris dan kolom kunci schema v0.1, alur AI Guide, risiko, gerbang migrasi. |
