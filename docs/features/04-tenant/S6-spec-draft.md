---
doc: docs/features/04-tenant/S6-spec-draft.md
rev: 0.1
tanggal: 2026-12-23
status: Draft — belum diratifikasi Hisyam
baca-bila: Merancang atau meninjau fitur S6 (Crowdsourcing Terstruktur); menentukan go/no-go build
sumber: audit-teknis-schema.md §A.4.3; docs/features/04-tenant/features.md; docs/features/04-tenant/overview.md; PROJECT_STATE.md
---

# S6 — Crowdsourcing Terstruktur: Draft Spesifikasi

> **Status implementasi:** Schema-level foundation selesai (`trustLevel` di `User`,
> `effortMinutesJson` di `VerificationVisit`). Implementasi penuh ditunda ke R1 sampai
> throughput kurator diukur pada demo sprint (lihat §F — Pemicu Go/No-Go).

---

## (a) Pernyataan Masalah: Bottleneck Kurasi

### Akar masalah

malang.city membutuhkan data lapangan yang akurat dan segar untuk 25–30 listing pada demo
Januari 2027 — dan ratusan listing di R1+. Verifikasi dilakukan manusia (kurator), yang
berarti kapasitas tumbuh **linear terhadap tenaga kerja**. Dengan tim inti 3 orang yang
sebagian besar mengerjakan pengembangan teknis, kapasitas kurasi nyata sangat terbatas.

Jika bottleneck ini tidak diatasi, skenario kegagalan berikut bisa terjadi:

1. **Data basi saat demo.** Listing yang diverifikasi minggu pertama bisa melewati TTL
   soft (jam/harga: 30 hari) sebelum hari demo.
2. **Skala tidak tercapai.** R1 memerlukan ratusan listing — mustahil jika setiap
   perubahan harus diproses satu per satu oleh kurator penuh waktu.
3. **Pemilik usaha frustrasi.** Jika perubahan data butuh waktu berhari-hari untuk
   disetujui, pemilik usaha tidak memiliki insentif untuk berkontribusi.

### Data yang mendukung hipotesis

- `unanswered_queries`: pertanyaan yang tidak terjawab karena data tidak ada atau basi
  adalah sinyal langsung di mana kapasitas kurasi perlu diperkuat.
- OB-3 (`effortMinutesJson`): data throughput yang akan dikumpulkan selama demo sprint
  (lihat `docs/research/curator-throughput-template.md`).

---

## (b) Arsitektur Solusi: Crowdsourcing Terstruktur

### Model: Wikipedia Pending Changes

Inspirasi dari mekanisme *Wikipedia Pending Changes* — kontributor baru menyumbang
perubahan, tetapi perubahan tersebut **tidak langsung tampil publik**; kontributor
berpengalaman (atau kurator) meriviu dan menyetujuinya. Sistem ini memungkinkan:

- Skala kontribusi data tanpa mengorbankan akurasi.
- Jalur karier kontributor: dari "baru" → "dipercaya" → "disetujui otomatis".
- Kurator fokus pada verifikasi lapangan yang tidak bisa dilakukan jarak jauh.

### Komponen arsitektur

```
[Pemilik/Kontributor]
       │
       ▼ mengusulkan perubahan via change_requests
[change_requests] ─── payload JSON per fact_key ──▶ [fact_definitions]
       │
       ▼ status: pending → approved/rejected/needs_visit
[Kurator — Batch Review UI]
       │
       ├─ approved ──▶ VerificationVisit baru ──▶ listing_facts diperbarui
       └─ needs_visit ──▶ kurator lakukan verifikasi lapangan
```

### Aliran data

1. Kontributor (pemilik usaha atau pengguna terpercaya) mengusulkan perubahan fakta.
2. Sistem membuat baris `change_requests` dengan status `pending`.
3. Kurator membuka antrian batch review (10 item per layar).
4. Kurator menyetujui, menolak, atau menandai `needs_visit`.
5. Jika disetujui: sistem membuat `VerificationVisit` baru dan memperbarui `listing_facts`.
6. Jika `needs_visit`: kurator melakukan kunjungan lapangan, lalu update status.

### Pemisahan tanggung jawab

| Peran | Tanggung jawab |
|---|---|
| Kontributor (trustLevel 0) | Mengusulkan perubahan; tidak bisa approve |
| Kontributor Terpercaya (trustLevel 1) | Mengusulkan perubahan; bisa approve perubahan kecil dari kontributor lain |
| Kontributor Auto-Approve (trustLevel 2) | Perubahan langsung pending 48 jam sebelum auto-publish |
| Kurator | Menyetujui semua perubahan; melakukan verifikasi lapangan |
| Editor/Admin | Override semua status |

---

## (c) Skema Payload `change_requests`

Kolom `payload` di tabel `change_requests` adalah JSON dengan struktur berikut:

```json
{
  "changes": [
    {
      "fact_key": "opening_hours",
      "proposed_value": {
        "monday": { "opens": "09:00", "closes": "21:00" },
        "tuesday": { "opens": "09:00", "closes": "21:00" }
      },
      "evidence": {
        "photo_url": "https://storage.malang.city/evidence/abc123.jpg",
        "source_note": "Foto papan jam buka, diambil 2026-12-20"
      },
      "context_note": "Jam buka berubah setelah renovasi Desember 2026"
    },
    {
      "fact_key": "price_range_idr",
      "proposed_value": { "min": 15000, "max": 50000 },
      "evidence": {
        "photo_url": "https://storage.malang.city/evidence/def456.jpg",
        "source_note": "Foto menu harga, diambil 2026-12-20"
      }
    }
  ]
}
```

### Aturan per tipe perubahan

| `fact_key` | Bukti foto wajib? | Verifikasi lapangan diperlukan? |
|---|---|---|
| `opening_hours` | Ya | Tidak (bisa via phone) |
| `price_range_idr` | Ya (foto menu) | Tidak (bisa via phone) |
| `is_halal` | Ya (foto sertifikat) | Ya (jika claimed "certified") |
| `wheelchair_accessible` | Ya | Ya (kondisi fisik) |
| `address` | Tidak | Ya |
| `phone` | Tidak | Tidak (cek online) |
| `description_id` / `description_en` | Tidak | Tidak |

### Validasi payload

- `fact_key` harus ada di tabel `fact_definitions`.
- `proposed_value` tipe harus cocok dengan `fact_definitions.data_type`.
- Jika `fact_definitions.requires_evidence = true`, kolom `evidence.photo_url` wajib diisi.
- Payload maksimal 10 perubahan per `change_request` (cegah abuse).
- Kontak terenkripsi (AES-256-GCM) disimpan terpisah dari payload; purge otomatis sesuai TTL.

---

## (d) Persyaratan UI Batch Review

### Tata letak (10 item per layar)

```
┌─────────────────────────────────────────────────────────────┐
│ [Nama Listing] — [Jenis Perubahan] — [Tanggal Diusulkan]    │
│                                                             │
│  FIELD: opening_hours                                       │
│  Nilai saat ini: Senin-Minggu 10:00-22:00                   │
│  Nilai diusulkan: Senin-Sabtu 09:00-21:00; Minggu tutup     │
│                                                             │
│  [Foto Bukti ▼]  ← expand/collapse                         │
│                                                             │
│  [✓ Setuju]  [✗ Tolak]  [📍 Perlu Kunjungan]              │
└─────────────────────────────────────────────────────────────┘
```

### Pintasan keyboard

| Tombol | Aksi |
|---|---|
| `A` | Approve item aktif |
| `R` | Reject item aktif |
| `V` | Tandai needs_visit |
| `J` / `K` atau `↓` / `↑` | Navigasi item berikutnya / sebelumnya |
| `Enter` | Konfirmasi aksi yang dipilih |
| `Esc` | Batal / tutup foto |
| `Space` | Toggle foto bukti |
| `Ctrl+Enter` | Submit semua keputusan di layar |

### Informasi yang ditampilkan per item

1. **Nama listing** + link ke halaman listing.
2. **Fact key** + label bahasa Indonesia dari `fact_definitions.label_id`.
3. **Nilai saat ini** (dari `listing_facts` aktif) vs **nilai diusulkan**.
4. **Foto bukti** (lazy-loaded thumbnail; expand on click).
5. **Catatan konteks** (`context_note`) dari kontributor.
6. **Profil kontributor:** `trustLevel`, jumlah approve sebelumnya, jumlah reject sebelumnya.
7. **Tanggal usulan** dan waktu tunggu sejak diajukan.

### Status antrian

- Tampilkan hitungan: "3 dari 10 dalam layar ini sudah diputuskan".
- Tombol "Simpan & Lanjut" aktif setelah semua 10 item di layar diputuskan.
- Peringatan jika item sudah menunggu > 48 jam.

---

## (e) Aturan Eskalasi Trust Level

### Kalkulasi otomatis

```
approved_count = jumlah change_requests yang disetujui kurator untuk kontributor ini
rejected_count = jumlah change_requests yang ditolak kurator untuk kontributor ini

if trustLevel == 0:
    if approved_count >= 5 AND rejected_count == 0:
        trustLevel = 1  # "Kontributor Terpercaya"

if trustLevel == 1:
    # Belum ada aturan eskalasi ke level 2 yang ditetapkan — perlu data dari demo sprint
    # [Usulan: approved_count >= 20 AND rejected_count / approved_count <= 0.05]
    pass

if trustLevel == 2:
    # Perubahan masuk dengan status "auto_pending" — 48 jam veto window
    # Jika tidak ada yang mem-veto dalam 48 jam → otomatis approved
    # Jika kurator mem-veto → kembali ke review manual
```

### Aturan tambahan

- **Penurunan level:** jika kontributor level 1 mendapat 3 reject berturut-turut, level
  kembali ke 0 secara otomatis dan masuk antrian review manual.
- **Level 2 — syarat tambahan [Usulan]:** perlu keputusan Hisyam sebelum diimplementasi.
  Kandidat: approved_count ≥ 20, rejection_rate ≤ 5%, dan verifikasi identitas (KTP/NIK hash).
- **Override manual:** kurator dan admin bisa mengubah `trustLevel` kapan saja.

### Field di schema

`User.trustLevel Int @default(0)` — nilai: 0 (baru), 1 (terpercaya), 2 (auto-approve).

---

## (f) Pemicu Go/No-Go Build S6

### Kondisi pengukuran

Data harus dikumpulkan selama **demo sprint** menggunakan template di
`docs/research/curator-throughput-template.md` dengan minimum **10 baris** per metode
verifikasi (on-site, phone).

### Kriteria keputusan

| Metrik | Ambang Go | Ambang No-Go (percepat S6) |
|---|---|---|
| p90 throughput on-site | ≤ 90 menit/listing | > 90 menit/listing |
| p90 throughput phone | ≤ 30 menit/listing | > 30 menit/listing |
| Kapasitas kurator for demo | Bisa cover 25–30 listing | Tidak bisa |
| `unanswered_queries` rate saat demo | < 20% pertanyaan tak terjawab | ≥ 20% |

### Jadwal keputusan

- **Minggu terakhir sebelum demo:** kumpulkan data throughput, hitung p50/p90.
- **H-7 sebelum demo:** Hisyam + tim inti memutuskan go/no-go S6.
- **Go:** S6 masuk sprint R1 pertama pasca-demo.
- **No-go (percepat):** S6 masuk sprint segera setelah demo, sebelum R1 lain dimulai.

---

## (g) Kriteria Penerimaan

### Schema (sudah diimplementasikan — P8)

- [x] `User.trustLevel Int @default(0)` ada di `core.prisma` dengan komentar level.
- [x] `VerificationVisit.effortMinutesJson Json?` ada di `directory.prisma` dengan komentar OB-3.
- [x] `npx prisma validate --config prisma7.config.ts` lulus tanpa error.

### Spesifikasi (draft ini)

- [x] Draft spec S6 ditulis mencakup (a)–(g).
- [ ] Draft diratifikasi Hisyam (menunggu).

### Implementasi (R1 — belum dimulai)

- [ ] Model `change_requests` dimigrasi ke DB dengan `payload JSON` bertipe validasi Zod.
- [ ] Endpoint `POST /api/v1/change-requests` menerima payload terstruktur + bukti foto.
- [ ] Endpoint `GET /api/v1/curator/queue` mengembalikan 10 item pending terurut waktu.
- [ ] Endpoint `POST /api/v1/curator/decisions` menerima batch keputusan (approve/reject/needs_visit).
- [ ] Logika eskalasi `trustLevel` diimplementasikan sebagai domain service.
- [ ] UI batch review 10 item/layar dengan pintasan keyboard.
- [ ] 48h veto window untuk trustLevel 2 diimplementasikan.
- [ ] Semua tes (unit + integration) lulus.
- [ ] Data throughput dari demo sprint dikumpulkan dan dianalisis (go/no-go decision terdokumentasi).

---

## Catatan Teknis

- `change_requests.payload` tidak pernah langsung `ai_visible` (I-7: konten dari pemilik
  tidak pernah langsung tampil ke AI).
- Kontak kontributor (phone/email) disimpan terenkripsi dan di-purge sesuai TTL yang
  dikonfigurasi (I-8 fail-closed).
- `token_hash` di `change_requests` untuk tautan sekali pakai (AUD-09).
- Semua persetujuan kurator menciptakan `VerificationVisit` baru — tidak ada UPDATE
  langsung ke `listing_facts` tanpa verifikasi (I-4 append-only).
