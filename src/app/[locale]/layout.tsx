import type { ReactNode } from "react";
import { A11yProvider } from "@/modules/core";

export default function LocaleLayout({ children }: { children: ReactNode }) {
  return <A11yProvider>{children}</A11yProvider>;
}

