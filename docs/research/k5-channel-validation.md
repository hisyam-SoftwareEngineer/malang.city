---
project: malang.city
dokumen: Validasi Kanal K5 — Skrip Wawancara Hotel & Uji MVC
version: 1.0
status: Usulan. Belum dijalankan; belum ada data. Semua ambang dan instruksi adalah usulan.
last_updated: 2026-12-23
terkait: docs/research/skrip-wawancara-v1.md, docs/research/lembar-catat.md, docs/ideation/07-go-to-market.md
bahasa: id/en (bilingual — pewawancara mungkin perlu menunjukkan dokumen ini kepada manajer hotel)
---

# Validasi Kanal K5 — Skrip Wawancara Hotel & Uji MVC
# K5 Channel Validation — Hotel Interview Script & MVC Test

---

## Bagian 1 — Skrip Wawancara Hotel (3 Pertanyaan Utama)
## Part 1 — Hotel Interview Script (3 Core Questions)

**Siapa yang diwawancarai / Who to interview:** Resepsionis, duty manager, atau siapa pun yang menjawab pertanyaan tamu sehari-hari. / Front-desk staff, duty manager, or whoever handles daily guest inquiries.

**Durasi / Duration:** ± 15–20 menit.

**Persetujuan / Consent:** Gunakan teks persetujuan Lampiran A dari `skrip-wawancara-v1.md`, sesuaikan untuk konteks B2B. / Use consent text from Appendix A of `skrip-wawancara-v1.md`, adapted for B2B context. Jangan merekam tanpa izin eksplisit. / Do not record without explicit permission.

---

### K5-H1 — Volume Pertanyaan Tamu / Guest Question Volume

**ID:** K5-H1

**Bahasa Indonesia:**
> "Dalam satu hari atau satu minggu biasa, kira-kira berapa kali tamu bertanya ke meja resepsi tentang hal-hal di luar hotel — misalnya tempat makan, tempat wisata, transportasi, atau jam buka suatu tempat? Apakah ada pertanyaan yang sama yang muncul berulang-ulang?"

**English:**
> "In a typical day or week, roughly how many times do guests ask the front desk about things outside the hotel — for example, where to eat, what to visit, how to get somewhere, or whether a place is open? Are there questions that come up again and again?"

**Probe / Catatan:**
- Minta perkiraan angka atau rentang; jangan menyebut angka terlebih dahulu. / Ask for an estimate or range; don't suggest a number first.
- Catat pertanyaan berulang yang disebutkan spontan. / Record recurring questions mentioned spontaneously.
- Menguji / Tests: H-09.

---

### K5-H2 — Reaksi terhadap QR Login-Wajib / Reaction to Login-Required QR

**ID:** K5-H2

**Bahasa Indonesia:**
> "Bayangkan ada kode QR di meja depan yang bisa dipindai tamu untuk mendapat rekomendasi tempat di Malang — jam buka, harga, cara ke sana. Namun, setelah dipindai, tamu diminta masuk dengan akun Google atau memasukkan email sebelum bisa bertanya. Menurut Anda, apa reaksi tamu Anda? Apakah mereka akan melanjutkan atau berhenti di sana?"

**English:**
> "Imagine a QR code at the front desk that guests can scan to get local recommendations in Malang — opening hours, prices, directions. But after scanning, guests are asked to sign in with a Google account or enter their email before they can ask questions. In your experience, how do you think your guests would react? Would they continue or drop off?"

**Probe / Catatan:**
- Ini adalah pertanyaan diagnostik untuk risiko Q-59 (friksi login D2 FINAL). Jangan menjanjikan bahwa login bisa dihilangkan. / This is a diagnostic for risk Q-59 (D2 FINAL login friction). Do not promise login can be removed.
- Catat segmen tamu yang disebutkan (mancanegara, domestik, lansia). / Note the guest segments mentioned (international, domestic, elderly).
- Menguji / Tests: H-09, Q-59.

---

### K5-H3 — Yang Paling Penting bagi Hotel / What Matters Most to the Hotel

**ID:** K5-H3

**Bahasa Indonesia:**
> "Jika ada layanan seperti itu — info tempat yang dicek dan diperbarui secara berkala, bisa dibagikan lewat QR ke tamu — apa yang paling penting bagi Anda? Apa yang akan membuat Anda tidak mau memasangnya atau berhenti memakainya?"

**English:**
> "If such a service existed — regularly verified local information, shareable via QR to guests — what would matter most to you? And what would make you decide not to use it, or stop using it?"

**Probe / Catatan:**
- Biarkan narasumber menyebut prioritasnya sendiri (merek, kontrol konten, biaya, privasi tamu). / Let the respondent name their own priorities (branding, content control, cost, guest privacy).
- Catat keberatan spontan; jangan membantah dalam sesi. / Record spontaneous objections; don't argue in-session.
- Menguji / Tests: H-09.

---

### Komitmen Nyata (catat ya/tidak) / Actual Commitment (record yes/no)

**K5-H-KN:**

**Bahasa Indonesia:**
> Minta satu komitmen kecil yang jujur:
> 1. Bersedia memasang QR uji coba di area resepsi selama dua minggu (tidak ada biaya, bisa dilepas kapan saja)?
> 2. Bersedia dihubungi kembali untuk meninjau hasil scan setelah dua minggu?
> 3. Ada orang lain di hotel ini yang perlu kami ajak bicara sebelum keputusan dibuat?

**English:**
> Ask for one small, honest commitment:
> 1. Willing to place a test QR at the front desk for two weeks (no cost, removable at any time)?
> 2. Willing to be contacted again to review scan results after two weeks?
> 3. Is there anyone else at the hotel we should speak with before a decision is made?

**Catatan etika / Ethics note:** Jangan meminta uang, tanda tangan kontrak, atau data tamu. / Do not ask for money, signed contracts, or guest data.

---

## Bagian 2 — Instruksi Uji MVC (Minimum Viable Channel)
## Part 2 — MVC Test Instructions (Minimum Viable Channel)

Uji MVC dirancang untuk mengukur apakah hotel mau secara aktif membagikan kanal ini kepada tamunya, dan apakah tamu benar-benar memindai QR. Ini bukan uji produk penuh; ini uji kanal distribusi.

The MVC test measures whether hotels will actively share this channel with guests, and whether guests actually scan the QR. This is not a full product test; it is a distribution channel test.

### Langkah 1 — Buat baris `referral_sources` / Step 1 — Create a `referral_sources` row

Masukkan satu baris ke tabel `referral_sources` di database dengan kolom berikut:

Insert one row into the `referral_sources` table in the database with the following fields:

| Kolom / Column | Nilai contoh / Example value |
|---|---|
| `code` | `mvc-hotel-[nama_singkat]` (contoh: `mvc-hotel-ijen`) |
| `label` | Nama hotel (contoh: "Hotel Ijen Malang") |
| `type` | `hotel` |
| `active` | `true` |

URL yang dihasilkan / Resulting URL: `https://malang.city/ref/mvc-hotel-[nama_singkat]`

> **Catatan:** Kode ini memungkinkan tim melacak asal scan tanpa menyimpan data tamu. / **Note:** This code lets the team track scan origin without storing guest data.

### Langkah 2 — Cetak QR / Step 2 — Print the QR

1. Buka generator QR (contoh: `qrcode.show` atau alat sejenis) dan masukkan URL referral di atas. / Open a QR generator (e.g., `qrcode.show` or similar) and enter the referral URL above.
2. Cetak ukuran minimal 10 × 10 cm, hitam-putih sudah cukup. / Print at least 10 × 10 cm; black-and-white is sufficient.
3. Tambahkan teks singkat di bawah QR (dua bahasa): / Add a short caption below the QR (bilingual):
   > **Indonesia:** "Panduan wisata Malang — scan untuk info tempat & jam buka"
   > **English:** "Malang local guide — scan for places & opening hours"
4. Pasang di area resepsi atau meja tamu yang mudah terlihat. / Place at the front desk or guest table where it is easily visible.
5. Catat tanggal pemasangan. / Record the installation date.

### Langkah 3 — Amati dan catat selama dua minggu / Step 3 — Observe and record for two weeks

Gunakan tabel di Lembar K5 MVC (lihat `lembar-catat.md`) untuk mencatat: / Use the K5 MVC table (see `lembar-catat.md`) to record:

- Jumlah scan per hari (dari log `referral_sources`) / Daily scan count (from `referral_sources` log)
- Apakah hotel secara aktif menyebut QR kepada tamu (observasi atau laporan staf) / Whether hotel staff actively mention the QR to guests (observation or staff report)
- Setiap hambatan yang dilaporkan (tamu berhenti di login, dll.) / Any friction reported (guests dropping off at login, etc.)

> **Catatan:** Jangan membandingkan angka scan antar hotel secara publik sebelum ada data berlabel `[Data-internal, n, tanggal]`. / **Note:** Do not compare scan numbers across hotels publicly before data is labeled `[Data-internal, n, date]`.

### Langkah 4 — Tindak lanjut hari ke-14 / Step 4 — Day-14 follow-up

Hubungi narasumber hotel kembali pada hari ke-14 untuk: / Contact the hotel respondent again on day 14 to:
1. Berbagi ringkasan scan (jumlah sesi, bukan data tamu). / Share a scan summary (session count, not guest data).
2. Bertanya: hambatan apa yang dirasakan staf atau tamu? / Ask: what friction did staff or guests experience?
3. Tanyakan apakah hotel bersedia melanjutkan ke pilot dua minggu kedua atau ke integrasi lebih dalam. / Ask whether the hotel is willing to continue to a second two-week pilot or deeper integration.

---

## Bagian 3 — Go/No-Go untuk Build T-10
## Part 3 — Go/No-Go for T-10 Build

> **Status:** [Usulan] — ambang di bawah ini adalah usulan tim; bukan keputusan Final Hisyam.

**Membangun fitur Digital Concierge penuh (T-10) membutuhkan sumber daya yang signifikan. Uji ini membantu memutuskan apakah investasi itu layak dilakukan sebelum demo.**

**Building the full Digital Concierge feature (T-10) requires significant resources. This test helps decide whether that investment is justified before the demo.**

### Ambang Go / Go Thresholds

Lanjutkan ke T-10 jika **kedua** kondisi berikut terpenuhi dari 5 hotel yang dihubungi: / Proceed to T-10 if **both** conditions are met across 5 hotels contacted:

| # | Kondisi / Condition | Ambang / Threshold |
|---|---|---|
| 1 | Hotel yang bersedia **aktif membagikan** QR kepada tamu (bukan sekadar memasang diam) / Hotels willing to **actively share** the QR with guests (not just passively display it) | ≥ 2 dari / of 5 |
| 2 | Hotel yang setuju untuk **pilot dua minggu** (memasang QR, melaporkan hambatan, dihubungi kembali) / Hotels that agree to a **two-week pilot** (place QR, report friction, be contacted again) | ≥ 1 dari / of 5 |

### Ambang No-Go / No-Go Thresholds

Tinjau ulang strategi kanal sebelum membangun T-10 jika: / Revisit channel strategy before building T-10 if:

- 0 dari 5 hotel bersedia pilot; **atau** / 0 of 5 hotels willing to pilot; **or**
- Hotel bersedia pilot tetapi ≥ 3 dari 5 menyebut friksi login sebagai hambatan utama. Dalam kasus ini, bawa temuan ke Hisyam sebelum lanjut — ini adalah konflik dengan keputusan D2 FINAL. / Hotels willing to pilot but ≥ 3 of 5 name login friction as the main barrier. In this case, bring findings to Hisyam before proceeding — this conflicts with D2 FINAL.

### Catatan Interpretasi / Interpretation Notes

- Sampel 5 hotel bersifat **indikatif, bukan representatif**. Jangan memakai angka ini sebagai klaim pasar. / A sample of 5 hotels is **indicative, not representative**. Do not use these numbers as market claims.
- Hasil yang terbelah (misalnya 2 dari 5 go, 1 dari 5 pilot) belum cukup. Tambah 3–5 hotel sebelum memutuskan. / Split results (e.g., 2 of 5 go, 1 of 5 pilot) are insufficient. Add 3–5 hotels before deciding.
- Semua hasil dicatat sebagai `[Data-internal, n = __, tanggal __]` setelah lembar catat diisi. / All results are recorded as `[Data-internal, n = __, date __]` once the note sheet is completed.

---

## Lampiran — Kartu Konsep K5 (teks tetap)
## Appendix — K5 Concept Card (fixed text)

Gunakan teks ini saat memperlihatkan konsep ke narasumber hotel. Jangan mengubahnya antar sesi tanpa mencatat perubahannya. / Use this text when showing the concept to hotel respondents. Do not change it between sessions without recording the change.

---

**Bahasa Indonesia:**
> Kami sedang meneliti layanan percakapan untuk wisatawan di Malang yang menjawab dari data tempat yang dicek tim, dengan sumber dan tanggal. Tamu Anda bisa dipandu lewat tautan atau kode QR. Layanan ini belum ada sebagai produk jadi; ini gambaran untuk diskusi, bukan penawaran. Kami independen, bukan layanan resmi pemerintah.

**English:**
> We are researching a conversational service for visitors in Malang that answers from place data verified by our team, with sources and dates. Your guests can be guided via a link or QR code. This service does not yet exist as a finished product; this is a concept for discussion, not an offer. We are independent, not an official government service.

---

*Dokumen ini berstatus Usulan. Belum ada data yang dikumpulkan. Semua angka ambang adalah estimasi tim dan bukan keputusan Final sampai Hisyam meratifikasinya.*

*This document is Proposed. No data has been collected yet. All threshold numbers are team estimates and are not Final decisions until ratified by Hisyam.*
