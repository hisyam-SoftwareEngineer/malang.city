---
doc: docs/ideation-simple/00-root.md
rev: 0.2
tanggal: 2026-12-14
status: Usulan — versi ringkas untuk pembaca umum
fungsi: >
  Akar (hub) versi IDEATION SIMPEL malang.city. Dibuat agar anggota tim baru,
  investor, atasan, atau pembaca umum paham proyek ini dalam 10 menit tanpa
  membaca dokumen teknis/bisnis yang penuh.
baca-bila: >
  Baru mengenal proyek; harus menjelaskan malang.city ke orang lain;
  butuh bahan ringkas untuk rapat/pitch.
induk: — (berkas ini adalah akar)
---

# Ideation Simpel — malang.city (Akar)

**Cara pakai folder ini:** baca berurutan 01 sampai 08, tiap berkas cukup
2–3 menit. Butuh versi lengkap (lensa bisnis + teknis)? Itu ada di
`../ideation/00-root.md` — folder ini versi ringkasnya, bukan penggantinya.

## Peta berkas

```mermaid
mindmap
  root((malang.city — Ringkas))
    Apa ini
      01-apa-ini.md
    Untuk siapa
      02-untuk-siapa.md
    Kenapa dipercaya
      03-kenapa-dipercaya.md
    Rasanya seperti apa
      04-cara-pakai.md
    Uang dari mana
      05-uang-dari-mana.md
    Berikutnya apa
      06-rencana-berikutnya.md
    Apa yang bisa gagal
      07-risiko-jujur.md
    Fitur apa saja
      08-fitur-apa-aja.md
```

## Daftar cabang

| Berkas | Isi | Baca bila |
|---|---|---|
| `01-apa-ini.md` | Penjelasan satu halaman: masalah dan solusi | Baru kenal proyek |
| `02-untuk-siapa.md` | Siapa penggunanya dan apa maunya mereka | Menjelaskan ke pihak luar |
| `03-kenapa-dipercaya.md` | Inti keunggulan: data dicek manusia, AI tidak mengarang | Pertanyaan "bedanya dengan Google/AI lain apa?" |
| `04-cara-pakai.md` | Perjalanan pengguna dari buka halaman sampai dapat jawaban | Demo; cerita ke pengguna |
| `05-uang-dari-mana.md` | Sumber uang, dijelaskan sederhana | Bicara dengan investor/atasan |
| `06-rencana-berikutnya.md` | Target demo Januari 2027 dan langkah setelahnya | Rapat kemajuan |
| `07-risiko-jujur.md` | Hal-hal yang bisa membuat ini gagal | Evaluasi sebelum komit |
| `08-fitur-apa-aja.md` | Daftar fitur dilihat dari empat jenis pengguna; ditandai [sekarang]/[nanti] | Menjawab "fiturnya apa saja?" |

## Aturan singkat folder ini

1. Satu cabang = satu berkas flat di `docs/ideation-simple/`; nomor baru
   melanjutkan nomor tertinggi.
2. Bahasa sehari-hari; hindari jargon (ID fitur, nama tabel, istilah spec).
   Rujukan detail cukup arahkan ke `../ideation/` atau dokumen teknis.
3. Semua berkas menautkan balik ke akar ini.
4. Perubahan dicatat di CHANGELOG.md proyek.

*Rev 0.2 — 2026-12-14. Cabang: 01–08 (08-fitur ditambahkan 2026-12-14).*
