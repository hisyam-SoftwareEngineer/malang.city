---
doc: docs/ideation/00-root.md
rev: 0.3
tanggal: 2026-12-14
status: Usulan — ideation, bukan sumber kebenaran
fungsi: >
  Akar (hub) section ideation malang.city. Berisi peta pikiran seluruh cabang,
  indeks berkas, dan aturan memperluas/memindahkan section ini.
baca-bila: >
  Mulai menelusuri ideation; mencari berkas cabang yang tepat;
  ingin memindahkan atau menyerahkan seluruh section ideation ke pihak lain.
induk: — (berkas ini adalah akar)
---

# Ideation — malang.city (Akar)

> **Peran penulis dokumen ini:** analis bisnis + penanggung teknis.
> Setiap klaim diberi label sumber: [Fakta-primer] [Data-internal] [Usulan]
> [Asumsi] [Hipotesis] [Ideasi] [Tidak diketahui]. Tidak ada angka tanpa label.

## 1. Apa itu section ini

Section ideation adalah ruang berpikir: visi, model bisnis, strategi pasar,
dan feasibility teknis yang **belum** menjadi keputusan. Semua isi berstatus
[Usulan]/[Ideasi]. Sumber kebenaran tetap:

- Keputusan Final: `dokumentasi_proyek_malang_city_v1_3.md` Bagian 4 (decision log)
- Spec fitur: `catalog/Sx-*.md` dan `guide/0x-*.md`
- Skema DB: `docs/tech/audit-teknis-schema.md`

Kalau isi cabang ideation bertentangan dengan decision log, decision log yang benar;
catat konfliknya di cabang yang bersangkutan, jangan diam-diam menimpa.

## 2. Peta pikiran

```mermaid
mindmap
  root((malang.city — Ideation))
    Visi & Ambisi
      01-visi-misi.md
    Pasar & Pengguna
      02-pasar-dan-pengguna.md
    Model Bisnis
      03-model-bisnis.md
    Moat & Keunggulan
      04-moat-dan-keunggulan.md
    Produk & Pengalaman
      05-produk-dan-pengalaman.md
    Teknologi & Arsitektur
      06-teknologi-dan-arsitektur.md
    Go-to-Market
      07-go-to-market.md
    Risiko & Asumsi
      08-risiko-dan-asumsi.md
    Roadmap & Milestone
      09-roadmap-dan-milestone.md
    Ekspansi & Opsi
      10-ekspansi-dan-opsi.md
    Fitur Apa Saja
      11-fitur.md
```

## 3. Indeks cabang

| Berkas | Cabang | Pertanyaan inti | Baca bila |
|---|---|---|---|
| `01-visi-misi.md` | Visi & ambisi | Ke mana proyek ini bisa tumbuh? | Orientasi; menyusun pitch |
| `02-pasar-dan-pengguna.md` | Pasar & pengguna | Untuk siapa, seberapa besar? | Validasi segmen; prioritas riset |
| `03-model-bisnis.md` | Model bisnis | Uang dari mana, ekonomi unitnya? | Keputusan monetisasi (S6) |
| `04-moat-dan-keunggulan.md` | Moat | Kenapa kita tidak mudah ditiru? | Posisi kompetitif; pitch investor |
| `05-produk-dan-pengalaman.md` | Produk | Apa nilai inti yang dikirim ke pengguna? | Menyusun prioritas fitur |
| `06-teknologi-dan-arsitektur.md` | Teknologi | Apakah ini bisa dibangun dan dipertahankan? | Keputusan teknis; kelayakan |
| `07-go-to-market.md` | Go-to-market | Bagaimana pengguna pertama datang? | Eksekusi akuisisi awal |
| `08-risiko-dan-asumsi.md` | Risiko | Apa yang bisa membunuh inisiatif ini? | Sebelum mengunci keputusan besar |
| `09-roadmap-dan-milestone.md` | Roadmap | Urutan kerja apa yang masuk akal? | Perencanaan rilis |
| `10-ekspansi-dan-opsi.md` | Ekspansi & opsi | Opsi nilai tambah di masa depan? | Brainstorming; pitch jangka panjang |
| `11-fitur.md` | Fitur apa saja yang ada | Ringkasan semua fitur lintas modul (direktori, AI Guide, akun, tenant, admin) + status rilis/spec | Menjawab "fiturnya apa saja?"; cerita produk end-to-end |

## 4. Aturan section ini (agar mudah disortir dan dipindahkan)

1. **Satu cabang = satu berkas.** Semua berkas berada langsung di
   `docs/ideation/` (flat, tanpa subfolder) sehingga sortir per nama berkas
   langsung memperlihatkan struktur mindmap.
2. **Nama berkas = `<nomor-dua-digit>-<slug-cabang>.md`.** Nomor menunjukkan
   urutan cabang dari akar. Nomor baru melanjutkan nomor tertinggi
   (jangan mengisi celah, jangan pakai ulang nomor yang sudah ada).
3. **Tautan hanya relatif dan hanya ke sesama berkas di folder ini**
   (atau path dokumen proyek lain dengan path relatif dari repo root),
   sehingga seluruh folder bisa dipindahkan/diserahkan utuh tanpa tautan putus.
4. **Front matter wajib** minimal: `doc`, `rev`, `tanggal`, `status`,
   `induk: docs/ideation/00-root.md`, dan `baca-bila`.
5. **Akar bertanggung jawab pada konsistensi**: setiap cabang menautkan balik
   ke akar (`00-root.md`) dan, bila relevan, ke cabang tetangga.
6. **Perubahan isi cabang dicatat sebagai entri CHANGELOG.md** sesuai aturan
   proyek; bump `rev` per berkas yang berubah.

## 6. Versi ringkas untuk pembaca umum

Untuk anggota tim baru, investor, atasan, atau pembaca umum, tersedia versi
ringkas tanpa jargon: `docs/ideation-simple/` (akar: `docs/ideation-simple/00-root.md`).
Struktur dan aturannya sama; isi dipangkas untuk pembaca 10 menit.

## 7. Cara menyerahkan (transfer) section ini

Folder ini dirancang portabel:

1. Salin seluruh isi `docs/ideation/` (berkas akar + semua cabang).
2. Sertakan `docs/features/00-overview.md` sebagai konteks ringkas proyek bila
   penerima tidak punya akses repo.
3. Sampaikan tiga aturan baca: mulai dari akar; semua berstatus [Usulan];
   decision log tetap sumber kebenaran.

---

*Rev 0.3 — 2026-12-14. Cabang: 01–11 (11-fitur ditambahkan 2026-12-14).
Perbarui indeks dan diagram ini setiap menambah/mengubah cabang.*
