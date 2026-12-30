import { redirect } from "next/navigation";
/**
 * Root publik — default locale id (docs/PROJECT_STATE.md) langsung masuk
 * direktori tempat. Tidak ada peta modul developer lagi di rute ini.
 */
export default function RootPage() {
  redirect("/id/places");
}
