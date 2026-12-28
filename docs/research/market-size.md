---
project: malang.city
dokumen: Template Riset Pasar — Ukuran Pasar Sekunder
version: 0.1
status: Template kosong. Hanya satu baris terisi dari sumber yang sudah diketahui. Semua baris lain memerlukan riset aktif.
last_updated: 2026-12-23
terkait: docs/tech/audit-teknis-schema.md §B.3.3, docs/research/skrip-wawancara-v1.md, docs/ideation/03-model-bisnis.md
---

# Template Riset Pasar — Ukuran Pasar Sekunder (malang.city)

## 0. Cara memakai dokumen ini

- Dokumen ini adalah **template riset sekunder**, bukan fakta pasar. Semua baris yang belum terisi berstatus `[Tidak diketahui]`.
- Kolom **Fakta / Angka** hanya boleh diisi jika ada **sumber yang bisa diperiksa** (URL atau nama dokumen + tanggal akses). Jangan mengisi dari ingatan atau estimasi tanpa dasar.
- Kolom **Label** mengikuti konvensi proyek: `[Fakta-sekunder; keyakinan tinggi/sedang/rendah]`, `[Estimasi]`, `[Tidak diketahui]`.
- Setelah diisi, angka dari dokumen ini **belum boleh** dipakai sebagai klaim di pitch deck atau GTM sebelum dikonfirmasi sebagai `[Fakta-sekunder]` dengan sumber tertulis.
- Riset meja ini melengkapi wawancara K1–K5 dan observasi OB-3; keduanya bukan pengganti satu sama lain.

---

## 1. Tabel Data Pasar Utama

### 1.1 Kedatangan Wisatawan Tahunan (Domestik + Mancanegara)

| Bidang | Isi |
|---|---|
| **Fakta / Angka** | Total kunjungan 2024: **2.073.317 domestik + 48.309 mancanegara = ± 2.121.626 kunjungan** |
| **Sumber** | Satu Data Kota Malang 2024 |
| **URL sumber** | `[URL — belum diisi; cari di: data.malangkota.go.id atau satu-data.malangkota.go.id]` |
| **Tanggal akses** | `[Tidak diketahui — cara mengisi: buka URL sumber, catat tanggal akses]` |
| **Metode pengumpulan** | Data resmi Pemerintah Kota Malang, dikutip dari referensi proyek |
| **Catatan penting** | Angka ini adalah jumlah **kunjungan**, bukan orang unik. Lihat RM-2 (`skrip-wawancara-v1.md §8`) untuk verifikasi definisi. Wisatawan mancanegara sekitar **2,3%** dari total (`[Fakta-sekunder; keyakinan sedang]` — dikutip dari `docs/tech/audit-teknis-schema.md §B.3.3`). |
| **Label** | `[Fakta-sekunder; keyakinan sedang]` — angka dari sumber pemerintah tetapi definisi kunjungan vs. orang unik belum dikonfirmasi |

---

### 1.2 Jumlah Akomodasi (Penginapan, Hotel, Homestay)

| Bidang | Isi |
|---|---|
| **Fakta / Angka** | `[Tidak diketahui]` |
| **Sumber** | `[Tidak diketahui — cara mengisi: BPS Kota Malang "Statistik Hotel dan Akomodasi"; Dinas Pariwisata Kota Malang; atau OSS-RBA BKPM untuk data izin usaha akomodasi]` |
| **URL sumber** | `[Tidak diketahui — cara mengisi: malangkota.bps.go.id → Publikasi → Pariwisata; atau oss.go.id]` |
| **Tanggal akses** | `[Tidak diketahui — cara mengisi: catat tanggal saat mengunduh atau membuka halaman]` |
| **Metode pengumpulan** | `[Tidak diketahui — cara mengisi: unduh PDF/Excel dari BPS; catat nama publikasi, tahun, dan nomor tabel]` |
| **Fokus** | Prioritaskan data Kecamatan Klojen (beachhead); jika tidak tersedia per kecamatan, catat data Kota Malang keseluruhan dan beri catatan cakupan. |
| **Label** | `[Tidak diketahui]` |

---

### 1.3 Jumlah Usaha F&B (Kuliner, Kafe, Restoran)

| Bidang | Isi |
|---|---|
| **Fakta / Angka** | `[Tidak diketahui]` |
| **Sumber** | `[Tidak diketahui — cara mengisi: BPS Kota Malang "Direktori Perusahaan/Usaha" atau Sensus Ekonomi; Dinas Koperasi dan UMKM Kota Malang; atau data NPWP sektor F&B dari DJP (tidak publik, perlu permintaan resmi)]` |
| **URL sumber** | `[Tidak diketahui — cara mengisi: malangkota.bps.go.id → Sensus Ekonomi 2016 atau update terbaru]` |
| **Tanggal akses** | `[Tidak diketahui — cara mengisi: catat tanggal akses]` |
| **Metode pengumpulan** | `[Tidak diketahui — cara mengisi: unduh dari BPS; atau hubungi Dinas UMKM Kota Malang secara langsung (Jl. Mayjen Sungkono 38)]` |
| **Fokus** | Prioritaskan Klojen; jika tidak tersedia, gunakan Kota Malang dengan catatan cakupan. |
| **Label** | `[Tidak diketahui]` |

---

### 1.4 Rata-rata Pengeluaran Wisatawan per Kunjungan

| Bidang | Isi |
|---|---|
| **Fakta / Angka** | `[Tidak diketahui]` |
| **Sumber** | `[Tidak diketahui — cara mengisi: BPS Kota Malang "Survei Pengeluaran Wisatawan Nusantara (Susenas)"; Kemenparekraf laporan "Neraca Satelit Pariwisata Nasional (Nesparnas)"; atau survei Dinas Pariwisata Kota Malang]` |
| **URL sumber** | `[Tidak diketahui — cara mengisi: kemenparekraf.go.id → Statistik → Nesparnas; atau bps.go.id → Statistik Pariwisata]` |
| **Tanggal akses** | `[Tidak diketahui — cara mengisi: catat tanggal akses]` |
| **Metode pengumpulan** | `[Tidak diketahui — cara mengisi: unduh laporan Nesparnas tahun terbaru; catat tahun survei dan apakah mencakup Malang secara spesifik atau agregat Jawa Timur]` |
| **Catatan penting** | Pisahkan pengeluaran wisatawan domestik dan mancanegara jika tersedia. Angka agregat Jawa Timur tidak langsung berlaku untuk Klojen. |
| **Label** | `[Tidak diketahui]` |

---

### 1.5 Penetrasi Digital di Kalangan UMKM Klojen

| Bidang | Isi |
|---|---|
| **Fakta / Angka** | `[Tidak diketahui]` |
| **Sumber** | `[Tidak diketahui — cara mengisi: Survei UMKM Dinas Koperasi & UMKM Kota Malang; laporan Bank Indonesia KPw Malang "Perkembangan UMKM"; atau data Google Business Profile yang dapat dilihat publik (observasi manual)]` |
| **URL sumber** | `[Tidak diketahui — cara mengisi: bi.go.id → KPw Malang → Kajian Ekonomi Regional; atau Dinas UMKM Kota Malang secara langsung]` |
| **Tanggal akses** | `[Tidak diketahui — cara mengisi: catat tanggal akses]` |
| **Metode pengumpulan** | `[Tidak diketahui — cara mengisi: (a) unduh laporan dari sumber yang disebutkan; atau (b) lakukan observasi OB-3 manual: dari 20–30 listing yang diverifikasi, catat berapa yang punya Google Business Profile aktif, media sosial aktif, dan website — ini menghasilkan data primer berlabel [Data-internal]]` |
| **Fokus** | "Penetrasi digital" di sini berarti: memiliki kehadiran online yang dapat diakses publik (peta, media sosial, atau website) dan memperbarui info setidaknya sekali dalam 6 bulan. Definisi ini perlu disepakati tim sebelum mengisi. |
| **Label** | `[Tidak diketahui]` |

---

## 2. Catatan Metodologi

### 2.1 Hierarki sumber yang disarankan

1. **Data pemerintah resmi** (BPS, Dinas Pariwisata, Satu Data): keyakinan tinggi jika ada metadata metodologi; medium jika hanya angka.
2. **Laporan lembaga keuangan** (Bank Indonesia, OJK): keyakinan tinggi untuk konteks ekonomi makro.
3. **Data primer tim** (OB-3, wawancara K4): `[Data-internal]` setelah ada n dan tanggal; tidak berlaku sebelum itu.
4. **Laporan industri/konsultan** (Deloitte, McKinsey, dll.): `[Klaim-pihak]`; catat siapa yang mensponsori laporan.
5. **Estimasi sendiri**: hanya boleh dipakai untuk ilustrasi model; wajib berlabel `[Estimasi]` dan tidak boleh masuk pitch tanpa dasar.

### 2.2 Hal yang sengaja tidak diisi

- Angka proyeksi pasar ("total addressable market"): memerlukan asumsi yang belum ada datasetnya.
- Perbandingan dengan kota lain (Yogyakarta, Bandung): bukan prioritas beachhead.
- Jumlah pengguna smartphone di Klojen: tidak tersedia per kecamatan di sumber publik yang ditemukan; gunakan data Jawa Timur/nasional dengan catatan cakupan jika diperlukan.

### 2.3 Langkah pengisian

1. Assign satu orang per baris.
2. Buka URL yang disarankan, unduh data, catat tanggal akses.
3. Isi kolom **Fakta / Angka** dan **Label** sesuai temuan.
4. Jika angka tidak ditemukan setelah 2 jam riset, catat `[Tidak ditemukan — sumber X, tanggal Y]` dan lanjut.
5. Review bersama tim sebelum angka dipakai di dokumen lain.

---

## 3. Referensi Silang

| Dokumen | Relevansi |
|---|---|
| `docs/tech/audit-teknis-schema.md §B.3.3` | Sumber data poin 1.1 (mancanegara 2,3%) |
| `docs/research/skrip-wawancara-v1.md §8 RM-2` | Instruksi verifikasi definisi data wisatawan (kunjungan vs. orang unik) |
| `docs/ideation/03-model-bisnis.md §2` | Aliran pendapatan yang bergantung pada data pasar ini |
| `docs/ideation/07-go-to-market.md §1` | Urutan masuk pasar; angka pasar ini mempengaruhi sizing kanal |
| `docs/research/skrip-wawancara-v1.md §3 K1` | Catatan rekrutmen mancanegara yang sulit (data K1 menambah konteks 1.1) |

---

*Dokumen ini berstatus template. Tidak ada angka yang dapat dipakai sebagai klaim pasar sampai baris terisi dengan sumber terverifikasi dan berlabel `[Fakta-sekunder]`.*
