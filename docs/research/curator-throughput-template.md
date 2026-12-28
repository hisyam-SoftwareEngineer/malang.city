---
doc: docs/research/curator-throughput-template.md
rev: 0.1
tanggal: 2026-12-23
status: Usulan
baca-bila: Mengukur throughput kurator selama demo sprint; analisis go/no-go S6
sumber: audit-teknis-schema.md §A.4.3 (OB-3); docs/features/04-tenant/S6-spec-draft.md
---

# Template Pengukuran Throughput Kurator

## Tujuan

Mengumpulkan data nyata tentang berapa lama kurator memverifikasi satu listing.
Data ini adalah **syarat go/no-go** sebelum membangun fitur S6 (crowdsourcing terstruktur):
jika throughput kurator sudah cukup untuk skala demo (25–30 listing), pembangunan S6
penuh bisa ditunda ke R1. Jika tidak cukup, S6 menjadi prioritas sprint berikutnya.

Kolom `steps_minutes` di catat per langkah sehingga kita bisa tahu **langkah mana yang
paling memakan waktu** dan mana yang bisa diotomasi atau didelegasikan ke kontributor.

---

## Instruksi Pencatatan (Selama Demo Sprint)

1. **Siapa yang mencatat:** setiap kurator mencatat sendiri segera setelah selesai melakukan
   verifikasi. Jangan mencatat dari ingatan setelah lebih dari 1 jam.
2. **Satuan waktu:** menit, dibulatkan ke 0,5 menit terdekat.
3. **Satu baris = satu kunjungan verifikasi** (satu listing, satu metode).
   Jika listing sama dikunjungi dua kali (mis. on-site lalu phone), buat dua baris.
4. **Langkah yang perlu dicatat** (sesuaikan bila langkah tidak berlaku):
   - `travel`: perjalanan ke lokasi (khusus on-site)
   - `intro`: memperkenalkan diri dan meminta izin (on-site/phone)
   - `photo`: pengambilan foto (on-site)
   - `data_entry`: mengisi formulir di aplikasi
   - `review`: meninjau dan menyetujui perubahan di panel kurator
   - `other`: tugas lain yang berhubungan dengan verifikasi ini
5. **Kolom `notes`:** catat hambatan, kondisi tidak biasa, atau kesalahan entri.
6. Simpan berkas ini di `docs/research/throughput-records/` dengan nama
   `YYYY-MM-DD_<inisial-kurator>.csv` atau tambahkan baris ke tabel di bawah.

---

## Tabel Pencatatan

| listing_id | verification_type | steps_minutes | total_minutes | notes |
|---|---|---|---|---|
| `place_xxx` | on-site | `{"travel":20,"intro":5,"photo":10,"data_entry":15,"review":5}` | 55 | Contoh baris — hapus sebelum pakai |
| | on-site | `{"travel":_,"intro":_,"photo":_,"data_entry":_,"review":_}` | | |
| | phone | `{"intro":_,"data_entry":_,"review":_}` | | |
| | email | `{"data_entry":_,"review":_}` | | |

**Catatan format `steps_minutes`:**
- Gunakan JSON satu baris; kunci adalah nama langkah, nilai adalah menit (angka).
- Langkah yang tidak dilakukan: **hapus kunci tersebut** dari JSON (jangan isi 0 bila memang tidak dikerjakan).
- `total_minutes` = jumlah semua nilai dalam `steps_minutes` (isi manual sebagai cek silang).

---

## Cara Menganalisis

### 1. Hitung total_minutes per metode

```
# Contoh dengan spreadsheet / pandas
df.groupby("verification_type")["total_minutes"].agg(["count","median","mean"])
```

Target awal (asumsi — belum divalidasi):
- on-site ≤ 90 menit per listing
- phone ≤ 30 menit per listing
- email ≤ 15 menit per listing

### 2. Hitung p50 dan p90

p50 (median) = nilai tengah bila data diurutkan.  
p90 = nilai pada persentil ke-90 — ini yang menentukan kapasitas terburuk yang masih bisa diprediksi.

```
# Python / pandas
p50 = df["total_minutes"].quantile(0.50)
p90 = df["total_minutes"].quantile(0.90)
```

Atau di Google Sheets:
```
=PERCENTILE(total_minutes_range, 0.5)   # p50
=PERCENTILE(total_minutes_range, 0.9)   # p90
```

### 3. Hitung kapasitas kurator per hari

```
jam_kerja_per_hari = 4  # jam efektif [asumsi; ubah sesuai kondisi tim]
menit_per_hari = jam_kerja_per_hari * 60

kapasitas_on_site_p50 = menit_per_hari / p50_on_site
kapasitas_on_site_p90 = menit_per_hari / p90_on_site
```

### 4. Identifikasi langkah bottleneck

```
# Rata-rata waktu per langkah
steps_df = df["steps_minutes"].apply(pd.Series)
steps_df.mean().sort_values(ascending=False)
```

Langkah dengan rata-rata tertinggi = kandidat otomasi atau delegasi (S6).

### 5. Keputusan go/no-go S6

| Kondisi | Keputusan |
|---|---|
| p90 on-site ≤ 90 menit DAN kurator bisa cover 25–30 listing sebelum demo | Go: bangun S6 R1 sesuai rencana |
| p90 on-site > 90 menit ATAU kapasitas tidak cukup untuk demo | No-go: percepat S6 ke sprint berikutnya |
| Data < 10 baris | Belum cukup — kumpulkan lebih banyak sebelum memutuskan |

---

## Kolom Referensi

| Kolom | Tipe | Keterangan |
|---|---|---|
| `listing_id` | String (CUID) | ID Place dari database |
| `verification_type` | Enum | `on-site` / `phone` / `email` |
| `steps_minutes` | JSON | Objek langkah → menit (lihat contoh di atas) |
| `total_minutes` | Number | Jumlah semua nilai `steps_minutes` |
| `notes` | String bebas | Hambatan, kondisi tidak biasa |
