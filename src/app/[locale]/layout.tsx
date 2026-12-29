import type { ReactNode } from "react";
import { A11yProvider } from "@/modules/core";

// Semua halaman di bawah [locale] membaca `params` (dan beberapa membaca sesi
// `cookies()`) sebelum merender, jadi shell statis Cache Components tidak bisa
// diprarender. Opts out dari validasi instant/static-shell untuk rute ini.
export const instant = false;

export default function LocaleLayout({ children }: { children: ReactNode }) {
  return <A11yProvider>{children}</A11yProvider>;
}

