import type { SupportedLocale } from "@/shared/types/common";

/**
 * Kamus i18n MOD-01. String auth (S2 Akun) ditambahkan 2026-12-18.
 * Layar auth wajib ber-locale id/en + label eksplisit untuk screen reader (WCAG 2.2 AA).
 */

export const dictionaries = {
  id: {
    brand: "MalangCity",
    tagline: "Direktori Wisata Terverifikasi, AI Guide Lokal & Pelaporan Kota Malang",
    nav: {
      explore: "Jelajah Tempat",
      aiGuide: "AI Guide",
      umkm: "Portal UMKM",
      lapor: "Lapor Kota",
      admin: "Moderasi",
    },
    a11y: {
      largeTextOn: "Mode Huruf Besar: Aktif",
      largeTextOff: "Mode Huruf Besar",
    },
    auth: {
      signInTitle: "Masuk / Daftar",
      signUpTitle: "Daftar dengan Email",
      emailLabel: "Email",
      emailRequired: "Email wajib diisi.",
      passwordLabel: "Password",
      newPasswordLabel: "Password baru",
      passwordRequired: "Password wajib diisi.",
      signInButton: "Masuk",
      signUpButton: "Daftar dengan Email",
      forgotLink: "Lupa password?",
      needAccount: "Belum punya akun? Daftar",
      haveAccount: "Sudah punya akun? Masuk",
      requestResetTitle: "Lupa Password",
      requestResetButton: "Kirim tautan reset",
      resetTitle: "Password Baru",
      resetButton: "Simpan password baru",
      genericSent:
        "Jika alamat email valid, instruksi telah dikirim. Buka email Anda untuk langkah berikutnya.",
      loginFailed: "Email atau password salah.",
      emailUnverifiedNotice:
        "Email Anda sudah terverifikasi. Silakan masuk.",
      emailErrorNotice: "Verifikasi email gagal: ",
      passwordChanged: "Password berhasil diganti. Silakan login kembali.",
      backToLogin: "Kembali ke layar masuk",
      verifiedBanner: "Email terverifikasi. Silakan masuk.",
      errorBanner: "Permintaan tidak valid: ",
      sending: "Mengirim…",
      privacy: "Kebijakan Privasi",
    },
    pages: {
      guideTitle: "AI Guide",
      guideBody:
        "Halaman AI Guide. Menggunakan fitur ini memerlukan akun yang sudah login (D2 FINAL).",
      adminTitle: "Panel Admin",
      adminBody: "Placeholder panel admin — hanya untuk peran staf (AK-03).",
      placesTitle: "Direktori Tempat",
      placeDetailTitle: "Detail Tempat",
      privacyTitle: "Kebijakan Privasi",
      privacyBody:
        "Ringkasan privasi akan diisi konten hukum final. Prinsip inti: email hanya untuk akun dan verifikasi; IP hanya tersimpan sebagai hash untuk pembatasan penyalahgunaan; data dapat dihapus melalui fitur hapus akun.",
    },
    ai: {
      // D2a (Q-59): banner konversi setelah kuota sesi anonim habis.
      anonQuotaReached:
        "Simpan percakapan & dapatkan lebih banyak pertanyaan — masuk dengan Google.",
    },
    consent: {
      title: "Persetujuan & Deklarasi Usia",
      privacySummary:
        "MalangCity mengumpulkan email dan data penggunaan untuk layanan direktori dan AI Guide. Data tidak dijual ke pihak ketiga. Anda berhak menghapus akun beserta seluruh data Anda kapan saja.",
      ageDeclaration: "Saya menyatakan berusia 18 tahun ke atas",
      accept: "Setuju & Lanjutkan",
      decline: "Tolak (AI Guide dikunci)",
      required: "Anda harus mencentang deklarasi usia untuk melanjutkan.",
    },
    directory: {
      placesTitle: "Direktori Tempat",
      searchLabel: "Cari tempat",
      searchPlaceholder: "Nama tempat atau kata kunci",
      districtLabel: "Kecamatan",
      districtAll: "Semua kecamatan",
      categoryLabel: "Kategori",
      categoryAll: "Semua kategori",
      halalLabel: "Halal",
      parkingLabel: "Tersedia parkir",
      wheelchairLabel: "Ramah kursi roda",
      applyButton: "Terapkan filter",
      resetButton: "Atur ulang",
      resultCountPrefix: "Jumlah hasil",
      emptyState: "Tidak ada tempat yang cocok dengan pencarian Anda.",
      verifiedBadge: "Terverifikasi",
      lastVerifiedPrefix: "Terakhir diverifikasi",
      accessibilityTitle: "Aksesibilitas",
      mapsLink: "Lihat di Google Maps",
      detailBack: "Kembali ke daftar tempat",
      addressLabel: "Alamat",
      openingHoursTitle: "Jam buka",
    },
  },
  en: {
    brand: "MalangCity",
    tagline: "Verified Tourism Directory, Local AI Guide & Civic Reporting for Malang",
    nav: {
      explore: "Explore Places",
      aiGuide: "AI Guide",
      umkm: "UMKM Portal",
      lapor: "City Reports",
      admin: "Moderation",
    },
    a11y: {
      largeTextOn: "Large Text Mode: On",
      largeTextOff: "Large Text Mode",
    },
    auth: {
      signInTitle: "Sign in / Sign up",
      signUpTitle: "Sign up with Email",
      emailLabel: "Email",
      emailRequired: "Email is required.",
      passwordLabel: "Password",
      newPasswordLabel: "New password",
      passwordRequired: "Password is required.",
      signInButton: "Sign in",
      signUpButton: "Sign up with Email",
      forgotLink: "Forgot password?",
      needAccount: "No account yet? Sign up",
      haveAccount: "Already have an account? Sign in",
      requestResetTitle: "Forgot Password",
      requestResetButton: "Send reset link",
      resetTitle: "New Password",
      resetButton: "Save new password",
      genericSent:
        "If the email address is valid, instructions have been sent. Check your inbox for the next step.",
      loginFailed: "Incorrect email or password.",
      emailUnverifiedNotice: "Your email is verified. Please sign in.",
      emailErrorNotice: "Email verification failed: ",
      passwordChanged: "Password changed. Please sign in again.",
      backToLogin: "Back to sign in",
      verifiedBanner: "Email verified. Please sign in.",
      errorBanner: "Invalid request: ",
      sending: "Sending…",
      privacy: "Privacy Policy",
    },
    pages: {
      guideTitle: "AI Guide",
      guideBody:
        "AI Guide page. Using this feature requires a signed-in account (D2 FINAL).",
      adminTitle: "Admin Panel",
      adminBody: "Admin panel placeholder — staff roles only (AK-03).",
      placesTitle: "Places Directory",
      placeDetailTitle: "Place Detail",
      privacyTitle: "Privacy Policy",
      privacyBody:
        "Final legal copy pending. Core principles: email is used only for account and verification; IP is stored only as a hash for abuse protection; data can be removed via account deletion.",
    },
    ai: {
      // D2a (Q-59): conversion banner after anonymous session quota is exhausted.
      anonQuotaReached:
        "Save your conversation & get more questions — sign in with Google.",
    },
    consent: {
      title: "Consent & Age Declaration",
      privacySummary:
        "MalangCity collects your email and usage data to provide the directory and AI Guide service. Your data is never sold to third parties. You may delete your account and all associated data at any time.",
      ageDeclaration: "I confirm I am 18 years of age or older",
      accept: "Accept & Continue",
      decline: "Decline (AI Guide will be locked)",
      required: "You must check the age declaration to continue.",
    },
    directory: {
      placesTitle: "Places Directory",
      searchLabel: "Search places",
      searchPlaceholder: "Place name or keyword",
      districtLabel: "District",
      districtAll: "All districts",
      categoryLabel: "Category",
      categoryAll: "All categories",
      halalLabel: "Halal",
      parkingLabel: "Parking available",
      wheelchairLabel: "Wheelchair accessible",
      applyButton: "Apply filters",
      resetButton: "Reset",
      resultCountPrefix: "Results",
      emptyState: "No places match your search.",
      verifiedBadge: "Verified",
      lastVerifiedPrefix: "Last verified",
      accessibilityTitle: "Accessibility",
      mapsLink: "View on Google Maps",
      detailBack: "Back to the places list",
      addressLabel: "Address",
      openingHoursTitle: "Opening hours",
    },
  },
} as const;

export function getDictionary(locale: SupportedLocale) {
  return dictionaries[locale] ?? dictionaries.id;
}
