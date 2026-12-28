---
doc: docs/research/q59-usability-test-plan.md
rev: 0.1
tanggal: 2026-12-23
status: Siap Eksekusi
pertanyaan: Q-59 — apakah friksi login (D2a progressive disclosure) menghalangi pengguna K2/K3/K5?
baca-bila: Sebelum menjalankan uji usabilitas QR concierge; saat meninjau keputusan D2a.
---

# Rencana Uji Usabilitas — Q-59: Progressive Disclosure Auth QR Concierge
# Usability Test Plan — Q-59: QR Concierge Progressive Disclosure Auth

---

## 1. Tujuan / Objectives

**ID:** Q-59

**Bahasa Indonesia:**
Membuktikan (atau membantah) bahwa alur "scan QR → satu jawaban AI gratis → prompt login" dapat
diselesaikan oleh mayoritas peserta segmen K2/K3/K5 tanpa bantuan. Hasil menentukan apakah D2a
(progressive disclosure) cukup, atau apakah D2 FINAL perlu ditinjau ulang.

**English:**
Confirm (or refute) that the flow "scan QR → one free AI answer → login prompt" can be completed
by a majority of K2/K3/K5 participants without assistance. The result determines whether D2a
(progressive disclosure) is sufficient, or whether D2 FINAL needs revisiting.

---

## 2. Kriteria Lulus/Gagal / Pass/Fail Criteria

| Kriteria / Criterion | Ambang Lulus / Pass Threshold | Tindakan bila Gagal / Action if Fail |
|---|---|---|
| Alur utama selesai tanpa bantuan / Main flow completed unaided | **>50%** peserta menyelesaikan `scan QR → satu jawaban → login prompt terlihat` | Tinjau ulang D2a; pertimbangkan onboarding inline atau langkah pengurang friksi |
| Peserta memahami banner konversi / Banner understood | >70% peserta dapat menjelaskan tujuan banner (`anonQuotaReached`) dengan kata-kata sendiri | Revisi copy banner sebelum peluncuran |
| Waktu sampai jawaban pertama / Time to first answer | Median ≤90 detik dari scan QR | Investigasi titik hambatan; pertimbangkan auto-submit |
| Login prompt tidak menyebabkan drop-off / Login prompt does not cause drop-off | ≥60% peserta memilih "masuk dengan Google" setelah melihat banner | Tambah opsi "lanjut nanti" atau tinjau urgensi copy |

---

## 3. Peserta / Participants

**Minimum n = 5.** Distribusi yang direkomendasikan (n = 8–10 untuk kepercayaan lebih tinggi):

| Segmen | Deskripsi | Minimum |
|---|---|---|
| K2 | Wisatawan lansia (60+), tidak terbiasa smartphone | 2 |
| K3 | Pendamping/keluarga wisatawan lansia | 1 |
| K5 | Tamu hotel/homestay yang mendapat QR dari staf | 2 |

**Kriteria inklusi:**
- Memiliki smartphone dengan kamera
- Belum pernah menggunakan malang.city sebelumnya
- Setuju memberikan persetujuan terekam (informed consent)

**Kriteria eksklusi:**
- Staf/tim proyek malang.city
- Peserta yang sudah dipaparkan prototipe sebelumnya

---

## 4. Tugas / Tasks

Tugas diberikan secara lisan dan kartu tugas (tidak ada instruksi langkah-langkah).

### Tugas 1 — Alur utama / Main Flow
> **ID:** T-Q59-01
>
> **Indonesia:** "Anda baru tiba di hotel. Staf meja depan menunjukkan kode QR ini di brosur.
> Gunakan untuk mencari tahu jam buka Pasar Besar Malang."
>
> **English:** "You have just arrived at the hotel. The front desk shows you this QR code on a
> flyer. Use it to find out the opening hours of Pasar Besar Malang."
>
> **Sukses / Success:** Peserta melihat jawaban AI, lalu melihat banner login prompt.

### Tugas 2 — Respons banner / Banner Response
> **ID:** T-Q59-02
>
> **Indonesia:** "Anda sudah mendapat satu jawaban. Sekarang Anda melihat pesan di layar.
> Apa yang akan Anda lakukan selanjutnya? Mengapa?"
>
> **English:** "You got one answer. Now you see a message on screen. What would you do next?
> Why?"
>
> **Sukses / Success:** Peserta mendeskripsikan tujuan banner secara akurat ATAU memilih
> "masuk dengan Google."

### Tugas 3 — Pemulihan kegagalan / Failure Recovery (opsional, bila waktu cukup)
> **ID:** T-Q59-03
>
> **Indonesia:** "Bayangkan Anda tidak ingin masuk sekarang. Apakah masih ada yang bisa Anda
> lakukan di aplikasi ini?"
>
> **English:** "Imagine you don't want to sign in now. Is there still anything you can do in
> this app?"
>
> **Sukses / Success:** Peserta menemukan bahwa direktori listing masih dapat diakses tanpa login.

---

## 5. Protokol Observasi / Observation Protocol

### Sebelum sesi / Before session
1. Siapkan perangkat uji dengan prototipe atau staging build.
2. Siapkan QR code yang mengarah ke URL dengan parameter `?ref=HOTEL-TEST-001`.
3. Briefing peserta: tujuan adalah mengevaluasi aplikasi (bukan kemampuan peserta).
4. Dapatkan persetujuan rekaman (audio/video layar).

### Selama sesi / During session
- **Fasilitator tidak memberi petunjuk.** Hanya boleh menjawab "terserah Anda" bila peserta
  bertanya "apakah saya harus...?".
- Catat:
  - Waktu mulai scan → waktu jawaban pertama tampil (detik).
  - Waktu jawaban pertama → waktu banner login prompt tampil (detik).
  - Apakah peserta membaca banner atau menutupnya.
  - Pilihan peserta setelah banner: (a) masuk Google, (b) keluar/abaikan, (c) bingung/tanya fasilitator.
  - Kutipan verbatim bila peserta mengucapkan sesuatu yang relevan.

### Setelah sesi / After session
- **Retrospective aloud (5 menit):** tanyakan apa yang membingungkan dan apa yang diharapkan.
- Isi lembar skor per peserta (tabel di bawah).

### Lembar skor per peserta / Per-participant score sheet

| Metrik | Peserta 1 | Peserta 2 | Peserta 3 | Peserta 4 | Peserta 5 |
|---|---|---|---|---|---|
| T-Q59-01 selesai tanpa bantuan? (Y/N) | | | | | |
| Waktu T-Q59-01 (detik) | | | | | |
| Peserta melihat banner? (Y/N) | | | | | |
| Peserta memahami banner? (Y/N) | | | | | |
| Pilihan setelah banner (Google/Keluar/Bingung) | | | | | |
| T-Q59-02 selesai? (Y/N) | | | | | |
| Catatan observasi kunci | | | | | |

---

## 6. Ambang Lulus/Gagal Agregat / Aggregate Pass/Fail Thresholds

Hitung setelah semua sesi selesai:

| Metrik | Formula | Lulus |
|---|---|---|
| Alur utama | (jumlah Y pada T-Q59-01) / n | >50% |
| Pemahaman banner | (jumlah Y pada "memahami banner") / n | >70% |
| Median waktu T-Q59-01 | median semua waktu (detik) | ≤90 |
| Konversi Google | (jumlah "Google") / n | ≥60% |

**Keputusan:**
- Semua metrik lulus → D2a cukup; lanjut implementasi penuh.
- 1–2 metrik gagal → tinjau copy/UX spesifik yang gagal; uji ulang (n=5 tambahan).
- >2 metrik gagal → eskalasi ke Hisyam; tinjau ulang D2 FINAL.

---

## 7. Artefak yang Diperlukan / Required Artifacts

- [ ] Prototipe/staging build dengan fitur D2a aktif
- [ ] QR code dengan `?ref=HOTEL-TEST-001` (type: hotel)
- [ ] Kartu tugas cetak (ID + EN)
- [ ] Lembar persetujuan (informed consent) sesuai PP 71/2019 pasal 26
- [ ] Perekam layar atau Lookback.io session

---

## 8. Penanggung Jawab / Owner

| Peran | Nama |
|---|---|
| Peneliti utama / Lead researcher | [TBD — Hisyam atau tim UX] |
| Notulis observasi | [TBD] |
| Kontak teknis (bila prototipe bermasalah) | Tim dev malang.city |

---

*Rev 0.1 — 2026-12-23. Dibuat sebagai bagian dari PROBLEM 5 (Q-59 + D2 FINAL). Diperbarui setelah sesi uji selesai.*
