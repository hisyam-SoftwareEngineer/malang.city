---
project: malang.city
dokumen: Audit Teknis, Rancangan Schema Database, Kerangka Keputusan Ekonomi/Pemerintah (Legal), dan Keputusan Teknis (API + Pipeline AI Coding)
version: 0.2
status: Usulan. Tidak ada keputusan Final baru. Belum ada berkas migrasi. Belum diperiksa oleh Hisyam. Fakta regulasi dicek lewat web, teks asli peraturan belum dibaca
last_updated: 2026-11-26
disusun_oleh: Claude (sesi 2026-11-26)
menggabungkan: audit_teknis_dan_schema_db_malang_city_v0_1.md (kini `docs\archive\audit_teknis_dan_schema_db_v0_1.md`); keputusan_ekonomi_pemerintah_dan_teknis_malang_city_v0_1.md (kini `docs\archive\keputusan_ekonomi_v0_1.md`)
sumber_diaudit: dokumentasi_proyek_malang_city_v1_3.md (Bagian 8F, 9, 10, 11, 17), docs\product\katalog-fitur.md (A10, A11), docs\product\user-stories.md (US-32 s/d 36, 40, 49), docs\research\panduan-wawancara.md
terkait: Q-29, Q-14, Q-04, Q-07, Q-02
---

# Audit Teknis, Schema DB, dan Kerangka Keputusan v0.2 (malang.city)

## 0. Cara memakai dokumen ini di sesi lain

- **Semua isi berstatus Usulan**, kecuali yang berlabel [Fakta-sekunder] atau [Fakta-primer] beserta sumbernya. Jangan mengubah Usulan, Asumsi, Hipotesis, atau Open Question menjadi keputusan.
- Status Final hanya berasal dari decision log di dokumen proyek (Bagian 4), bukan dari dokumen ini.
- Struktur: **Bagian A** audit teknis dan schema (dari audit v0.1), **Bagian B** ekonomi, pemerintah (legal), dan keputusan teknis (dari berkas keputusan v0.1), **Bagian C** catatan verifikasi konsistensi (baru di v0.2), **Bagian D** open questions gabungan, **Bagian E** append ke PROJECT_STATE.md.
- Penomoran ID tidak diubah dari v0.1: AUD-01 s/d AUD-15, I-1 s/d I-8, Q-29a, Q-30 s/d Q-32, Q-33 s/d Q-36.
- Tugas yang disarankan untuk sesi lanjutan: (a) tantang temuan AUD-01 s/d AUD-15, terutama yang berlabel Tinggi, dan cari celah yang terlewat; (b) uji apakah 21 tabel P0 realistis untuk tim inti 3 orang dalam sekitar 5 minggu; (c) tantang model uang di B.3 dan cari variabel yang terlewat; (d) periksa teks asli PP 20/2026, PP 33/2026, dan PP 8/2021 beserta turunannya; (e) uji apakah resep review di B.6 realistis untuk tim 3 orang; (f) setelah gerbang di A.8 dan keputusan struktur entitas tertutup, turunkan menjadi migrasi Laravel, tes invarian, spesifikasi OpenAPI v0, dan konfigurasi CI.
- Label yang dipakai: [Fakta-primer], [Fakta-sekunder], [Klaim-pihak], [Data-internal], [Estimasi], [Asumsi], [Hipotesis], [Pilihan pemilik], [Usulan], [Tidak diketahui], [Belum ditetapkan].

### Batas analisis (yang belum diperiksa)

- `PROJECT_STATE.md` tidak ada di berkas project (hanya templat prompt). Analisis memakai dokumen v1.3 sebagai sumber kebenaran.
- Tidak ada "guide teknis" sebagai berkas tunggal. Audit dilakukan atas bagian teknis yang tersebar di beberapa berkas (lihat front matter).
- Klaim spesifik engine DB (dukungan CHECK, hak akses) dan versi Laravel/PHP **belum diverifikasi**. Verifikasi di dokumentasi resmi sebelum dipakai.
- Peran "penasihat bisnis" dipakai sebagai lensa, bukan sumber data. Tidak ada angka pendapatan, harga, atau biaya yang diketahui; semuanya [Tidak diketahui] sampai ada [Data-internal].
- Fakta regulasi diambil dari pencarian web (artikel DJP di pajak.go.id, media hukum dan ekonomi, jurnal ilmiah, basis data peraturan). Teks peraturan asli **belum dibaca**; PP 33/2026 belum dicek ke JDIH/Setneg. Verifikasi ke sumber resmi dan konsultasikan ke profesional.
- Klaim bias evaluator LLM bersumber dari makalah arXiv; hasilnya spesifik pada model dan tugas yang diuji.
- Nama alat (Pest, PHPStan/Larastan, Pint, Infection, Deptrac, Spectral, `composer audit`) dan nomor RFC/OWASP disebut dari pengetahuan umum dan **belum diverifikasi** ketersediaan serta versinya.
- Penyusun adalah LLM. Jangan menjadikan sesi AI mana pun sebagai reviewer tunggal atas kode yang ditulisnya sendiri.

## 1. Kesimpulan gabungan

1. **Teknis (audit):** prinsip teknis di berkas kuat (RAG grounded, fallback "tidak tahu", cache terjemahan, kuota, pemisahan data uji), tetapi ada 15 celah; 6 di antaranya langsung memengaruhi schema (AUD-01, 03, 04, 05, 08, 09). Semuanya masih murah diperbaiki karena belum ada data atau migrasi. **Syarat: jangan migrate ke lingkungan demo/produksi** sebelum tiga gerbang ditutup (A.8): engine DB dan kuota (Q-29), kebijakan retensi log chat, dan TTL kesegaran data.
2. **Ekonomi:** uang ada di selisih antara biaya menjaga data tetap benar dan nilai yang dibayar pihak yang terbantu. Data terverifikasi adalah aset yang menyusut (TTL berfungsi seperti depresiasi). Pembayar pertama yang paling masuk akal adalah perantara, karena yang mereka beli adalah waktu staf yang bisa diukur. UMKM satuan menyusul. [Hipotesis; dokumen proyek §16].
3. **Pemerintah:** yang dirancang adalah optimasi legal (insentif, pemilihan struktur, minimisasi data), bukan penghindaran yang melanggar hukum. Alasan praktis: pendiri berusia 17 tahun, aturan pajak baru dibuat untuk menutup pemecahan entitas, dan produk dijual dengan klaim "tepercaya".
4. **Pipeline AI coding:** perhatian manusia adalah sumber daya paling langka di tim 3 orang. Pusatkan di kontrak (data dan API) serta invarian; serahkan sisanya ke AI. Review yang tidak bias berarti oracle deterministik sebagai hakim, reviewer dari model berbeda, dan reviewer yang diukur dengan bug yang ditanam.

---

# BAGIAN A. Audit teknis dan schema database

## A.1 Temuan audit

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

**Catatan D2 (2026-12-05; D2 FINAL).** Terkait AUD-04: **D2 FINAL (revisi 2026-12-05; Keputusan pemilik via sesi 2026-12-05):** AI Guide HANYA dapat digunakan oleh pengguna yang **SUDAH LOGIN**. Kunci identitas dan kuota = `user_ref` (akun login, jalur S2) saja; tidak ada akses anonim. `ip_hash` opsional hanya untuk rate-limit penyalahgunaan (abuse protection), BUKAN kuota; tidak ada kuota berbasis `ip_hash`. "Token sesi bertanda tangan" pada baris AUD-04 di atas tetap sebagai konteks historis v0.2, begitu pula resolusi D2 versi anonim sesi sebelumnya (DITOLAK pemilik). Lapisan terbaru di `guide\00-konvensi-api.md` rev 0.3 §3/§4. Konten asli baris tidak diubah. — Menunggu ratifikasi formal Hisyam.

**Catatan D4 (2026-12-05).** Terkait AUD-03 / NFR-DATA-01: keputusan D4 decision log ([Usulan — menunggu ratifikasi Hisyam]) menetapkan `show_hard_stale` default **false** — hard-stale tetap dianggap tidak ada data, sesuai AUD-03; bila saklar diaktifkan, nilai lama tampil hanya di blok terpisah berlabel "DATA LAMA" + tanggal, tidak pernah dasar rekomendasi (S5 rev 0.3 FR05/FR08/FR24–25). Konten asli baris tidak diubah. — Sesi agen 2026-12-05, atas delegasi pemilik; menunggu ratifikasi Hisyam.

### Status regulasi yang relevan (PDP)

- PP 33/2026 (peraturan pelaksana UU PDP 27/2022) ditetapkan dan diundangkan 16 Juli 2026, berlaku 16 Januari 2027, dengan masa transisi enam bulan. [Fakta-sekunder; dicek 2026-11-26 lewat beberapa media hukum dan basis data peraturan; belum dicek ke JDIH/Setneg.]
- Sumber yang ditemukan: meridianhukum.com/peraturan/pp-no-33-tahun-2026; justisio.com/blog/pp-pdp-disahkan-jangan-sampai-kena-sanksi; katadata.co.id (artikel 3/9/2026 tentang PP PDP berlaku Januari 2027).
- Tanggal demo (Q-14) belum diketahui, jadi rancang log chat agar patuh sejak awal.
- Beberapa ulasan hukum menyebut PP ini juga mengatur keberatan atas pemrosesan otomatis dan data pribadi anak. Relevansinya bagi AI Guide belum dinilai [verifikasi ke ahli hukum].

## A.2 Inkonsistensi antar berkas proyek

1. Instruksi project menyebut `MalangCity-Definition.md` dan `fitur-catalog.md`, padahal berkas aktual bernama `dokumentasi_proyek_malang_city_v1_3.md` dan `katalog_fitur_lengkap_malang_city_v1_1.md`. (Catatan bertanggal 2026-12-05: nama-nama berkas pada butir ini adalah kondisi saat audit ditulis; setelah restrukturisasi 2026-12-05, katalog fitur kini `docs\product\katalog-fitur.md` dan nama lama lainnya diarsipkan di `docs\archive\` — konten asli audit dipertahankan.)
2. Katalog "lengkap" v1.1 tidak memuat W-01 s/d W-10, A-01 s/d A-09, T-01 s/d T-05, dan R-01 s/d R-08, karena itu ada di dokumen v1.3 Bagian 8. Tidak ada satu registri fitur, jadi ID bisa bentrok kelak.
3. T-10 dan US-48 (Digital Concierge) berstatus pasca-demo, tetapi panduan v1.1 (K5-08, OB-4) menguji tautan/QR sebelum demo. Perlu pelacak sumber minimal di P0.
4. A-01 berlabel "Final" di dokumen Bagian 8B, sedangkan decision log (Bagian 4) hanya memuat "tanya-jawab dari data direktori". Guardrail rinci di Bagian 10 berstatus Usulan.
5. AK-01 (login tenant P1) versus T-01 (formulir pemilik P0): lihat AUD-09. US-03 versus OB-2: lihat AUD-08.
6. Dokumen Bagian 11 menyebut "Redis/database cache" untuk cache terjemahan, sedangkan Bagian 10 rule 8 menyebut "di database". Usulan resolusi: terjemahan di DB (tahan lama, bisa diaudit), penghitung kuota di cache.
7. Panduan wawancara merujuk `docs\research\lembar-catat.md`. Berkas ini ada di lampiran sesi 2026-11-26 (diperiksa pada sesi ini), jadi catatan v0.1 bahwa berkas itu "tidak ada di project" **dikoreksi**.

## A.3 Asumsi yang dipakai untuk schema

| Asumsi | Status | Validasi atau pemicu tinjau ulang |
|---|---|---|
| Schema portabel: tanpa tipe vector, spatial, atau partial index di P0. | [Usulan] | Q-29 menjawab engine. Jalankan CI di engine yang sama dengan target. |
| Fakta ber-provenans (`listing_facts` dan `fact_definitions`), append-only. | [Usulan] | Ukur waktu entri 3 listing pertama. Satu kunjungan memberi satu `verification_id` ke semua fakta yang dicatat saat itu, jadi tidak ada klik tambahan. |
| TTL (soft/hard, hari): jam dan harga 30/90, kenyamanan fisik 180/365, halal 180/365. Alamat dan koordinat tanpa kedaluwarsa otomatis. | [Asumsi] | Alasan: info usaha kecil berubah lebih cepat daripada struktur bangunan. Validasi: persentase ketidakcocokan OB-3 dan cek ulang sampel di minggu terakhir. Pemilik validasi: tim inti; Hisyam menetapkan. Semuanya config, bukan hardcode. |
| Set minimum agar listing boleh `published`: nama, alamat, koordinat, kategori, jam buka, satu foto cover yang lolos review privasi, dan persetujuan pemilik aktif. | [Usulan] | Fakta kenyamanan opsional. Bila kosong, AI mengatakan "belum ada data" (US-45). |
| Data wawancara K1–K5 tidak masuk DB aplikasi (E-6). Hanya data OB-3 yang masuk. | [Usulan] | Sesuai panduan wawancara. |
| Status halal dimodelkan sebagai: certified, self_declared, not_applicable, unknown, dengan bukti dan nomor sertifikat. AI hanya boleh berkata "bersertifikat halal" bila certified dan ada bukti. | [Usulan] | [Verifikasi ke sumber resmi tentang aturan sertifikasi halal sebelum dipakai]. |

## A.4 Schema v0.1: invarian dan inventaris

### A.4.1 Invarian (masing-masing harus punya tes otomatis)

- **I-1:** Fakta publik harus punya `verification_id`. Listing `published` hanya bila lolos set minimum.
- **I-2:** Sumber dan tanggal di jawaban AI dirender server dari DB, bukan ditulis LLM.
- **I-3:** Status verifikasi (*fresh / soft_stale / hard_stale / incomplete*) dihitung, tidak disimpan. `publish_state` (editorial) dan status verifikasi adalah dua sumbu terpisah.
- **I-4:** Baris fakta tidak pernah di-UPDATE. Nilai baru membuat baris baru dan menggantikan yang lama, sehingga `ai_message_sources.fact_id` mengunci nilai dan tanggal persis yang dipakai jawaban. `audit_logs` append-only (hak UPDATE/DELETE dicabut dari role aplikasi) [verifikasi dukungan engine].
- **I-5:** Tidak ada kolom diagnosis atau kesehatan. Definisi fakta dengan `is_sensitive=true` ditolak sampai ada keputusan hukum.
- **I-6:** Uang = integer rupiah. Timestamp = UTC. Jam operasional = TIME lokal WIB dengan flag lewat tengah malam.
- **I-7:** Konten dari pemilik tidak pernah langsung `ai_visible`.
- **I-8:** Retensi fail-closed. `purge_after` NOT NULL dan pencatatan chat mati bila kebijakan retensi belum dikonfigurasi.

### A.4.2 Inventaris: 21 tabel P0

- **Referensi (5):** `districts`, `categories`, `tags`, `listing_tag`, `fact_definitions`
- **Direktori (5):** `listings`, `listing_translations`, `listing_opening_hours`, `listing_facts`, `listing_media`
- **Verifikasi dan tata kelola (6):** `users`, `verification_visits`, `listing_consents`, `change_requests`, `audit_logs`, `online_claim_checks`
- **AI Guide (5):** `ai_conversations`, `ai_messages`, `ai_message_sources`, `unanswered_queries`, `referral_sources`
- **Ditunda ke P1, hanya didefinisikan:** akun dan klaim tenant, statistik tampilan harian (agregat), halaman Digital Concierge penuh, slot berlabel, tabel consent umum.
- **Bukan tabel:** kuota dan budget harian (cache), set uji emas (fixture di repo), `corpus_version` (hash deterministik atas himpunan fakta aktif yang published).

### A.4.3 Kolom dan aturan kunci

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

**Catatan D2 (2026-12-05; D2 FINAL).** Terkait baris `ai_conversations` di atas: sesuai **D2 FINAL** (Keputusan pemilik via sesi 2026-12-05), kunci identitas percakapan = `user_ref` (akun login, jalur S2) saja — pengguna **SUDAH LOGIN**; tidak ada jalur anonim. `ip_hash` opsional hanya untuk rate-limit penyalahgunaan (abuse protection), bukan kuota. `session_token_hash` pada baris di atas tetap sebagai konteks historis v0.2 dan tidak dipakai untuk skema baru; baris asli tidak diubah. — Menunggu ratifikasi formal Hisyam.

### A.4.4 Relasi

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

## A.5 Alur AI Guide yang diusulkan (konsekuensi ke schema)

1. Pertanyaan masuk dengan token sesi. Cek kuota sesi, batas IP longgar, dan budget harian global. Bila habis: mode degradasi ke pencarian direktori.
2. LLM menerima indeks ringkas (nama, kategori, tag dwibahasa) lalu memilih ID listing.
3. Server mengambil fakta aktif ber-`ai_visible` untuk ID tersebut dan menghitung kesegaran per fakta (soft dan hard TTL).
4. LLM menjawab dalam format terstruktur: klaim per klaim dengan `fact_id`.
5. Validator: `fact_id` harus ada di himpunan hasil retrieval; angka dalam teks harus cocok dengan nilai fakta yang dikutip (dengan normalisasi format). Gagal: fallback "tidak tahu" dan catat ke `unanswered_queries`.
6. Server merender sumber dan tanggal dari DB. Fakta *soft-stale* diberi peringatan. Fakta *hard-stale* diperlakukan sebagai tidak ada data (`stale_data`).
7. Simpan `ai_messages` dan `ai_message_sources` sesuai kebijakan retensi.

## A.6 Risiko dan asumsi paling rapuh (teknis)

1. **Engine DB belum diketahui.** Konstrain CHECK baru ditegakkan di MySQL 8.0.16 ke atas [belum diverifikasi]. Tegakkan juga di aplikasi dan uji di engine target, bukan hanya SQLite.
2. **Beban pekerjaan ada di panel admin**, bukan di tabelnya. Lima form (listing, fakta, jam, media, kunjungan) adalah jalur kritis tiga orang dalam sekitar 5 minggu. Tabel referensi dan `change_requests` bisa dipangkas bila waktu mepet.
3. **Validator angka** bisa salah menolak format seperti "Rp25.000", "25k", dan "25,000 rupiah". Penolakan aman (jatuh ke "tidak tahu") tetapi merugikan UX. Ukur tingkat penolakan di set uji emas.
4. **Retrieval berbasis indeks prompt** hanya valid untuk korpus kecil. Pemicu tinjau ulang: sekitar 100 listing, atau recall di set uji turun [Usulan, angka tanpa dasar data].
5. **Kesegaran saat demo.** Listing yang diverifikasi di Minggu 1–2 bisa melewati ambang *soft* jam/harga saat demo. Tanggal demo (Q-14) belum diketahui, jadi jadwalkan cek ulang telepon di minggu terakhir.
6. **Ukuran token indeks** (sekitar 2.000 token) adalah Asumsi. Ukur dengan tokenizer penyedia LLM sebelum bergantung padanya.

## A.7 (dicadangkan untuk kesinambungan penomoran v0.1)

Bagian ini sengaja kosong agar rujukan "A.8" tetap sejajar dengan "Bagian 8" pada audit v0.1.

## A.8 Gerbang sebelum migrasi ke lingkungan demo/produksi

| Gerbang | Pemilik | Tenggat | Status |
|---|---|---|---|
| (a) Q-29 diperluas: engine dan versi DB, akses migrasi, kuota, penyedia dan model LLM, backup | Hisyam | Minggu 1 | Belum |
| (b) Kebijakan retensi log chat, dengan konsultasi hukum dan pendamping dewasa (Q-02) | Hisyam | Minggu 1 | Belum |
| (c) TTL kesegaran dan set minimum publikasi | Hisyam bersama tim inti | Minggu 1 | Belum |

## A.9 Langkah berikutnya dan ukuran keberhasilan (teknis)

1. Tutup gerbang A.8(a) s/d A.8(c).
2. Setelah A.8(a) minimal diketahui: buat migrasi Laravel untuk 21 tabel, seeder referensi (hanya Klojen, kategori, dan `fact_definitions`), serta tes untuk I-1 s/d I-8. Versi Laravel/PHP diverifikasi di dokumentasi resmi.
3. Ukuran keberhasilan: `migrate:fresh --seed` lulus di engine target; semua tes invarian hijau; 3 listing percobaan bisa dientri end-to-end di lingkungan non-produksi (waktu dicatat; data dibuang); validator menolak seluruh kasus uji injeksi dan jawaban tanpa sumber.

---

# BAGIAN B. Ekonomi, pemerintah (legal), dan keputusan teknis

## B.1 Abstraksi: empat variabel

| Variabel | Isi untuk malang.city |
|---|---|
| Aliran nilai | Wisatawan memakai gratis (lalu lintas). Perantara membayar karena staf berhenti menjawab pertanyaan yang sama. |
| Aset | Data lapangan bertanggal. Menyusut sesuai TTL dan tumbuh linear terhadap tenaga verifikasi. |
| Kurva biaya | Verifikasi: linear terhadap tenaga kerja (batas skala sebenarnya). Inferensi AI: turun dengan cache. |
| Kendala | Kapasitas hukum pendiri di bawah 18 tahun, PDP, ketergantungan pada fasilitas Biru Kreatif (Q-29), waktu sekitar 5 minggu. |

## B.2 (dicadangkan, lihat B.3)

## B.3 Aliran uang dan ekonomi

### B.3.1 Model [Usulan]

```
Net_12bln ≈ Σ R_perantara + Σ R_UMKM
          − N_listing × (V0 + k × Vr)    # menjaga aset: verifikasi awal + cek ulang
          − Q × Cq                       # inferensi per percakapan (biaya akuisisi)
          − biaya tetap
```

| Variabel | Sumber ukur | Status |
|---|---|---|
| V0 (verifikasi awal per listing) | `verification_visits` (on_site) dan OB-3 | [Tidak diketahui] |
| Vr (cek ulang per listing) | `verification_visits` (phone) | [Tidak diketahui] |
| k (frekuensi cek ulang) | Turunan TTL soft/hard | [Asumsi] |
| Cq (biaya per percakapan) | Token di `ai_messages`; **harga per token tidak ada di schema** (Q-04, Q-29) | [Tidak diketahui] |
| Q (volume percakapan) | `ai_conversations` | [Tidak diketahui] |
| R (pendapatan) | Komitmen K4/K5 dan OB-4 (di luar DB aplikasi) | [Tidak diketahui] |

Koreksi v0.2: schema v0.1 mengumpulkan **V0, Vr, dan Q secara penuh**, serta **Cq hanya sebagian** (token masuk/keluar, bukan biaya rupiah). R diukur lewat wawancara dan tindak lanjut komitmen, bukan lewat DB aplikasi. Rumusan "4 dari 6 variabel" di v0.1 dibaca "3 penuh + 1 sebagian".

### B.3.2 Implikasi mikroekonomi [Usulan atau Hipotesis]

- **Batas atas harga perantara = nilai waktu staf yang dihemat** (pertanyaan berulang x menit x biaya staf). Ukur lewat K5-01, K5-02, K5-09. Jangan menghitung dari harapan lalu lintas, karena belum ada lalu lintas dan klaim lalu lintas dilarang (E-4, E-5).
- **Biaya skala ada di tenaga verifikasi, bukan server.** Alokasikan verifikasi berdasarkan permintaan: tempat yang paling sering ditanyakan dan tidak terjawab (`unanswered_queries`) diverifikasi lebih dulu.
- **Cold start teratasi lewat urutan.** Perantara membayar untuk penghematan tenaga, bukan untuk lalu lintas, jadi sisi bayar tidak harus menunggu sisi pengguna ramai. [Hipotesis; uji lewat H-09].
- **Rp0 tunai tidak sama dengan biaya ekonomi nol.** Fasilitas Biru Kreatif [Klaim-pihak] adalah subsidi dalam bentuk barang berjangka waktu dengan ketergantungan; batas kuota dan IP masih Q-29.

### B.3.3 Makroekonomi (hanya yang relevan)

- Wisatawan mancanegara sekitar 2,3% dari total 2024 [Estimasi: 48.309 ÷ (2.073.317 + 48.309); Fakta-sekunder, Satu Data Kota Malang 2024, keyakinan sedang]. Segmen mancanegara adalah [Pilihan pemilik], tetapi volume uangnya lebih mungkin datang dari arus domestik. Uji nilai per kepala, bukan jumlah.
- Biaya inferensi mungkin berdenominasi USD [Tidak diketahui; tergantung penyedia di balik Biru Kreatif]. Risiko kurs baru muncul saat lepas dari fasilitas tersebut.
- Inflasi harga makanan bisa mempercepat perubahan harga, sehingga TTL harga mungkin perlu lebih pendek [Hipotesis; uji dari data OB-3].

## B.4 Tuas pemerintah yang sah

| Tuas | Fakta (berlabel) | Implikasi |
|---|---|---|
| PPh final UMKM (PP 20/2026) | [Fakta-sekunder; artikel DJP dan media; dicek 2026-11-26; teks PP belum dibaca.] Berlaku mulai 22 April 2026. Tarif tetap 0,5% dengan batas omzet Rp4,8 miliar per tahun. CV dan PT umum dikeluarkan dari fasilitas; wajib pajak orang pribadi dan PT Perorangan dapat memakainya tanpa batas waktu. Pembebasan omzet Rp500 juta hanya untuk wajib pajak orang pribadi. Salah satu tujuan aturan ini adalah mencegah pemecahan usaha menjadi banyak entitas oleh orang atau keluarga yang sama. | Pada skala awal, selisih pajak antar struktur kecil dibanding risiko IP, liabilitas, dan kapasitas hukum. Jangan memecah entitas. Pilihan struktur bukan soal tarif semata. |
| PT Perorangan | [Fakta-sekunder; PP 8/2021 dan media hukum.] Syarat: memenuhi kriteria usaha mikro/kecil, satu pemegang saham, pendiri WNI berusia minimal 17 tahun dan cakap hukum, dan pendiri hanya dapat mendirikan satu kali dalam setahun. Pendirian lewat pernyataan elektronik, tanpa akta notaris. Sebuah kajian ilmiah menyebut ketidakpastian hukum karena batas usia pendiri (17) berbeda dari batas cakap hukum umum. | Teks aturan terbuka untuk usia 17, tetapi "cakap hukum" di bawah 18 tidak pasti. Keputusan sulit dibalik, jadi butuh notaris atau konsultan pajak dan pendamping dewasa (Q-02). Waktu keputusan: **sebelum rupiah pertama**. |
| PDP (PP 33/2026) | [Fakta-sekunder.] Ditetapkan 16 Juli 2026, kepatuhan penuh wajib mulai 16 Januari 2027. Denda administratif maksimal 2% dari pendapatan tahunan (Pasal 185), tidak otomatis dan bisa nol. | Denda finansial kecil bila pendapatan mendekati nol, tetapi sanksi lain dan reputasi tetap ada. Arsitektur minim data (sesi anonim, retensi pendek, tanpa data kesehatan) menurunkan biaya kepatuhan. Ini penghindaran yang sah karena memang tidak memproses datanya. Kewajiban spesifik (misalnya penunjukan pejabat PDP untuk pengendali tertentu) perlu dinilai ahli hukum. |
| PSE | [Verifikasi ke sumber resmi; belum diperiksa.] | Masukkan ke daftar periksa sebelum peluncuran publik. |
| Dinas Pariwisata (B2G) | Dokumen §13: surat dukungan atau pilot terbatas, bukan pendapatan awal dan bukan eksklusif. | Tunda B2G. Pengadaan butuh badan hukum dan siklusnya lambat [Hipotesis]. |
| Fasilitas Biru Kreatif | [Klaim-pihak] hosting, database, AI API. | Lihat B.3.2 dan Q-29. |

### Batas yang tidak boleh dilampaui

- Penghindaran yang melanggar hukum tidak dirancang dalam dokumen ini. Optimasi legal (insentif, pemilihan struktur, minimisasi data) boleh.
- Anggota tim di bawah 18 tahun: kontrak, rekening, dan badan usaha memerlukan pendamping dewasa dan konsultasi hukum. Tidak menerima uang, nomor rekening, atau tanda tangan kontrak sebelum itu ada (E-5, Q-02).

## B.5 Keputusan teknis D1: gaya API

| Opsi | Kelebihan | Kekurangan |
|---|---|---|
| A. Monolit Blade/Livewire, tanpa API publik | Paling cepat | Tidak ada kontrak yang bisa diperiksa mesin. Perantara/QR dan klien lain nanti menuntut kerja ulang. |
| **B. REST contract-first (OpenAPI) tipis + admin monolit** | AI mendapat spesifikasi yang bisa diuji otomatis. Batas stabil untuk AI Guide. | Biaya awal di jalur 5 minggu. |
| C. GraphQL | Fleksibel | Permukaan serangan dan biaya lebih besar; tidak sepadan untuk 25–30 listing. |

**Rekomendasi [Usulan]: B**, dengan permukaan kecil (sekitar 8–10 endpoint [Asumsi]): `listings`, `guide/messages`, `change-requests`, `health`. Pemicu tinjau ulang: bila Q-07 memilih Inertia dan tidak ada klien eksternal sebelum demo, pertahankan OpenAPI hanya untuk `/guide`.

Prinsip API:
- Respons guide membawa `sources[]` (dirender server dari DB, I-2), `freshness`, `outcome` (enum stabil), dan `quota_remaining`.
- Header `Idempotency-Key` pada POST guide, agar percobaan ulang di jaringan lemah tidak memotong kuota dua kali.
- Error memakai format problem-details (RFC 9457) [verifikasi nomor RFC]. Kuota habis memakai 429 dengan `Retry-After`.
- Uang berupa integer rupiah, waktu ISO 8601 dengan offset, paginasi kursor, versi `/v1` dengan perubahan aditif saja.
- Tidak ada PII di URL. Token `change-requests` diperiksa per objek (OWASP API Security Top 10 [verifikasi versi]).
- **Tanpa streaming di P0.** Validator (I-2) butuh jawaban lengkap sebelum klaim ditampilkan; streaming dan validasi pasca-generasi saling bertentangan. Keputusan ini dapat dibalik.

## B.6 Keputusan teknis D2: pipeline AI menulis dan mereview kode

| Opsi | Masalah |
|---|---|
| A. AI yang sama menulis dan mereview | Bias evaluator (lihat bukti di bawah). |
| **B. Generator + reviewer model berbeda + gerbang deterministik; perhatian manusia ditaruh menurut tingkat risiko** | Butuh kedisiplinan CI. |
| C. Manusia mereview semua | Tidak muat di tim 3 orang dalam sekitar 5 minggu. |

**Rekomendasi [Usulan]: B.**

### Bukti bias evaluator [Fakta-sekunder; dicek 2026-11-26]

- Makalah "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv 2404.13076): GPT-3.5 Turbo, GPT-4, dan Llama 2 cenderung tidak proporsional menyukai ringkasan buatan sendiri dibanding buatan model lain atau manusia; kekuatan bias berkorelasi dengan kemampuan mengenali keluaran sendiri.
- Makalah "Do LLM Evaluators Prefer Themselves for a Reason?" (arXiv 2504.03846): preferensi merugikan terhadap jawaban sendiri yang salah tetap muncul, model yang lebih kuat lebih sulit menyadari kesalahannya, dan penalaran panjang sebelum vonis dapat menguranginya.
- Batas: hasil spesifik pada model dan tugas yang diuji; belum tentu berlaku persis pada kode Laravel.

### Resep review yang tidak bias [Usulan]

1. **Oracle deterministik sebagai hakim.** Pest, PHPStan/Larastan, Pint, `composer audit`, tes arsitektur (Pest arch atau Deptrac), linter OpenAPI (Spectral) plus contract test, tes migrasi di engine target, dan mutation testing (Infection) untuk validator, kuota, dan kesegaran [verifikasi ketersediaan dan versi]. Temuan reviewer hanya dihitung bila disertai tes gagal atau jejak yang bisa direproduksi. "LGTM" tidak punya bobot.
2. **Independensi.** Reviewer dari keluarga model atau vendor berbeda dengan konteks terpisah. Ini mengurangi bias tetapi tidak menghapus galat yang berkorelasi, sehingga poin 1 tetap hakim [Hipotesis].
3. **Buta dan adversarial.** Reviewer menerima spesifikasi, diff, dan hasil tes, tanpa alasan atau penilaian diri generator. Tugasnya: temukan cacat, urutkan keparahan, sertakan reproduksi. Pisahkan lintasan per kekhawatiran (keamanan, privasi/PDP, pelanggaran I-1 s/d I-8, aksesibilitas, performa).
4. **Tes ditulis lebih dulu dan tidak bisa diubah generator.** Tes berasal dari kriteria penerimaan oleh manusia atau agen lain. CI memblokir perubahan pada berkas tes tanpa persetujuan manusia; kalau tidak, AI akan "memperbaiki" tes yang gagal dengan melemahkannya.
5. **Kalibrasi reviewer dengan bug yang ditanam.** Tanam sekitar 10 cacat [Usulan, angka tanpa dasar data] di cabang sandbox pada modul validator dan kuota, lalu ukur berapa yang tertangkap. Ambang penerimaan reviewer [Belum ditetapkan] sampai ada baseline.
6. **Tingkat risiko menentukan mata manusia.** Tingkat 1 (wajib dibaca manusia): validator, kuota, retensi dan persetujuan, auth, migrasi fakta, prompt. Tingkat 2 (review AI plus CI): CRUD dan UI. Tingkat 3 (CI saja): boilerplate.
7. **Spesifikasi sebagai batas kualitas.** Format: konteks, batasan, non-goals, kriteria penerimaan, urutan kerja, definition of done. Satu modul per PR.
8. **Rantai pasok.** Setiap dependensi baru disetujui manusia dan dicek di registry, karena AI bisa mengarang nama paket. Pin versi lewat lockfile.

## B.7 Risiko dan asumsi paling rapuh (ekonomi, legal, pipeline)

1. **Harga perantara dibatasi hemat staf.** Belum diuji [Hipotesis]. Uji lewat K5-01/02/09 dan komitmen OB-4. Jangan menerima uang dulu (E-5).
2. **Struktur entitas** sulit dibalik dan kapasitas hukum di bawah 18 tidak pasti. Hanya profesional dan pendamping dewasa yang bisa memutuskan.
3. **Ketergantungan Biru Kreatif** (kuota, IP). Tanpa Q-29, model biaya bertumpu pada subsidi yang tidak tertulis.
4. **Contract-first menambah beban** di jalur kritis. Pangkas endpoint sebelum memangkas gerbang CI.
5. **Reviewer lintas vendor** bisa tetap buta pada cacat yang sama; itu sebabnya oracle deterministik menjadi hakim.
6. **Segmen mancanegara kecil secara volume** (sekitar 2,3%) sementara berstatus [Pilihan pemilik] sebagai sasaran utama. Nilai per kepala belum diketahui.

## B.8 Langkah berikutnya dan ukuran keberhasilan (ekonomi, legal, pipeline)

| Langkah | Pemilik | Ukuran |
|---|---|---|
| Konsultasi notaris atau konsultan pajak bersama wali dewasa soal struktur, sebelum menerima rupiah | Hisyam | Memo tertulis berisi opsi, biaya, dan risiko |
| Pastikan K5 mencatat angka beban pertanyaan dan waktu staf | Tim inti | Angka tercatat untuk seluruh sesi K5 |
| Tulis OpenAPI v0 dan pasang gerbang CI (termasuk proteksi berkas tes) | Hisyam, Fahry | Contract test hijau; perubahan tes tanpa persetujuan terblokir |
| Kalibrasi reviewer dengan bug yang ditanam | Hisyam | Baseline recall tercatat; ambang ditetapkan |
| Catat keputusan di decision log | Hisyam | Entri tercatat |

---

# BAGIAN C. Catatan verifikasi konsistensi (baru di v0.2)

Pemeriksaan silang antara audit v0.1 dan berkas keputusan v0.1, dilakukan 2026-11-26.

1. **Koreksi kesalahan sesi.** Pada jawaban sebelumnya, penyusun sempat menyatakan berkas audit v0.1 tidak ada di lampiran. Pernyataan itu **salah**; berkas ada dan sudah diperiksa. Hasilnya di poin 2 s/d 5.
2. **Rujukan schema cocok.** I-1 s/d I-8 (termasuk I-2), `verification_visits`, `listing_facts`, `unanswered_queries`, `ai_messages`, dan `ai_conversations` yang disebut berkas keputusan memang ada di audit.
3. **Klaim "4 dari 6 variabel" dikoreksi.** V0 dan Vr terpenuhi lewat `verification_visits` (`method`, `cash_cost_idr`, `effort_minutes`); Q lewat `ai_conversations`. Cq baru **sebagian**: `ai_messages` mencatat token, tetapi harga per token tidak ada di schema dan masih [Tidak diketahui] (Q-04, Q-29). Lihat B.3.1.
4. **Penomoran Open Question tidak bentrok.** Audit mengusulkan Q-29a dan Q-30 s/d Q-32; berkas keputusan mengusulkan Q-33 s/d Q-36. Di v0.2 keduanya digabung di Bagian D tanpa mengubah nomor. Catatan: Q-02 dan Q-33 beririsan (pendamping dewasa dan struktur entitas), sehingga Q-33 dirujuk sebagai turunan Q-02.
5. **Tanggal PP 33/2026 sama** di kedua berkas (ditetapkan 16 Juli 2026, berlaku 16 Januari 2027); keduanya masih [Fakta-sekunder].
6. **Pernyataan "tidak ada keputusan Final baru"** berlaku untuk seluruh dokumen. Pemilihan berkas keputusan v0.1 sebagai acuan dan penggabungan ke v0.2 adalah pilihan berkas, bukan keputusan proyek.
7. **Yang belum diperiksa:** teks asli PP 20/2026, PP 33/2026, PP 8/2021; ketersediaan dan versi alat CI; engine DB dan versi Laravel/PHP. Semuanya [Tidak diketahui] atau [Fakta-sekunder] sampai diverifikasi.

---

# BAGIAN D. Open questions gabungan (usulan untuk dicatat)

| ID usulan | Pertanyaan | Kenapa penting |
|---|---|---|
| Q-29a | Engine dan versi DB, akses migrasi, driver cache/queue, penyedia dan model LLM, kebijakan backup di fasilitas Biru Kreatif? | Menentukan tipe kolom, konstrain, dan kelayakan retrieval |
| Q-30 | Berapa lama log chat boleh disimpan, dan apa dasar pemrosesannya menurut UU PDP dan PP 33/2026? | Kolom `purge_after`, kepatuhan, dan risiko data kesehatan di teks bebas |
| Q-31 | TTL soft/hard per jenis fakta dan set minimum publikasi? | Perilaku AI saat data basi dan gerbang publikasi |
| Q-32 | Kunci kuota untuk pengguna anonim dan nilai kuota? | Biaya API, pengalaman tamu hotel, dan keamanan demo |
| Q-33 | Struktur entitas apa yang dipakai saat rupiah pertama masuk, dan siapa pendamping dewasanya? (turunan Q-02) | Kapasitas hukum, liabilitas, kepemilikan IP |
| Q-34 | API contract-first atau monolit tanpa API publik? | Kontrak yang bisa diuji mesin dan kanal perantara |
| Q-35 | Ambang penerimaan reviewer AI setelah baseline bug yang ditanam? | Kepercayaan terhadap review otomatis |
| Q-36 | Berapa nilai waktu staf perantara per pertanyaan berulang? | Batas atas harga B2B |

---

# BAGIAN E. Sumber dan append ke PROJECT_STATE.md

## Sumber yang ditemukan (belum diverifikasi ke teks asli)

- PP 20/2026 (PPh final UMKM): artikel DJP di pajak.go.id (judul "PP 20/2026: Tarif PPh 0,5% bagi UMKM Orang Pribadi Berlaku Selamanya"); antaranews.com/berita/5599549 (CV dan PT dikeluarkan dari fasilitas); pajakku.com/artikel/aturan-pajak-umkm-yang-masih-berlaku-dalam-pp-202026 (pembebasan Rp500 juta khusus orang pribadi).
- PT Perorangan: hukumonline.com (syarat pendirian PT perorangan); jdih.kemenkeu.go.id (PP 8/2021, unduhan PDF); jurnal.syntaxliterate.co.id (kajian ketidakpastian usia pendiri di bawah 18 tahun).
- PP 33/2026 (PDP): meridianhukum.com/peraturan/pp-no-33-tahun-2026; justisio.com/blog/pp-pdp-disahkan-jangan-sampai-kena-sanksi; katadata.co.id (artikel 3/9/2026); news.harianjogja.com (denda hingga 2%, Pasal 185).
- Bias evaluator LLM: arxiv.org/abs/2404.13076; arxiv.org/abs/2504.03846.

## Append ke PROJECT_STATE.md

```
### 2026-11-26 — Claude
- Aksi: audit teknis lintas berkas (15 temuan) + schema v0.1 (21 tabel P0) + kerangka keputusan ekonomi, pemerintah (legal), dan teknis (API + pipeline AI coding); digabung jadi v0.2 dengan catatan verifikasi konsistensi (Bagian C)
- Status: Usulan; fakta regulasi dicek via web (PP 20/2026, PP 33/2026, syarat PT Perorangan), teks asli belum dibaca; belum ada berkas migrasi
- Keputusan baru: tidak ada (semua berstatus Usulan)
- Koreksi: klaim "4 dari 6 variabel" menjadi "3 penuh + Cq sebagian" (harga per token tidak ada di schema)
- Open questions baru: Q-29a, Q-30, Q-31, Q-32 (teknis); Q-33 s/d Q-36 (struktur entitas, API, ambang reviewer, nilai waktu staf perantara)
- Perlu update: dokumen proyek §10/§11/§12 (model biaya dan pendapatan); katalog (pelacak sumber minimal T-10, API, registri fitur terpadu); user stories (US-03 jadi predikat objektif)
```

## Changelog

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.2 | 2026-11-26 | Menggabungkan audit teknis v0.1 dan kerangka keputusan v0.1 tanpa mengubah ID. Menambahkan Bagian C (verifikasi konsistensi, koreksi Cq sebagian, koreksi catatan berkas lembar catat, koreksi kesalahan sesi tentang berkas audit) dan Bagian D (open questions gabungan). |
| 0.1 (audit) | 2026-11-26 | Dokumen awal audit: AUD-01 s/d AUD-15, inkonsistensi, asumsi, invarian, schema v0.1, alur AI Guide, risiko, gerbang migrasi. |
| 0.1 (keputusan) | 2026-11-26 | Dokumen awal kerangka keputusan: abstraksi, model uang, tuas pemerintah, D1 (API), D2 (pipeline AI coding), risiko, open questions. |
