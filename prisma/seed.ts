import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
/**
 * Guardrail US-36: Prevent dummy/test seed data from EVER leaking into production.
 */
if (process.env.NODE_ENV === "production") {
  console.error(
    "[BLOCKED - US-36] Refusing to run prisma/seed.ts in production environment."
  );
  process.exit(1);
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is not set. Copy .env.example to .env first.");
  process.exit(1);
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const DAY_MS = 24 * 60 * 60 * 1000;

type StaffRole = "admin" | "kurator" | "editor";
type StaffIds = Partial<Record<StaffRole, string>>;

interface StaffSeed {
  role: StaffRole;
  label: string;
  email: string;
  password?: string;
}

interface AccessibilitySeed {
  wheelchairAccessible: boolean;
  accessibleToilet: boolean;
  rampAvailable: boolean;
  disabledParking: boolean;
  notesId: string;
}

interface PlaceSeed {
  slug: string;
  name: string;
  descriptionId: string;
  descriptionEn: string;
  address: string;
  latitude: number;
  longitude: number;
  openingHoursJson: { days: string[]; open: string; close: string };
  isHalal: boolean;
  hasParking: boolean;
  categorySlug: string;
  accessibility: AccessibilitySeed;
  status: "UNVERIFIED" | "PENDING" | "VERIFIED" | "EXPIRED";
  verifiedDaysAgo: number | null;
  visitMethod?: "on_site" | "phone";
  cashCostIdr?: number;
  effortMinutes?: number;
}

/**
 * S2 Akun / A.4.3: dev-only staff bootstrap. Roles: admin (all access),
 * kurator (verifikasi + data lapangan), editor (draf listing saja).
 */
async function seedStaffUsers(prisma: PrismaClient): Promise<StaffIds> {
  const staff: StaffSeed[] = [
    {
      role: "admin",
      label: "Admin",
      email: process.env.DEV_ADMIN_EMAIL ?? "admin@malang.city.local",
      password: process.env.DEV_ADMIN_PASSWORD,
    },
    {
      role: "kurator",
      label: "Kurator",
      email: process.env.DEV_KURATOR_EMAIL ?? "kurator@malang.city.local",
      password: process.env.DEV_KURATOR_PASSWORD,
    },
    {
      role: "editor",
      label: "Editor",
      email: process.env.DEV_EDITOR_EMAIL ?? "editor@malang.city.local",
      password: process.env.DEV_EDITOR_PASSWORD,
    },
  ];

  const ids: StaffIds = {};
  for (const member of staff) {
    if (!member.password || member.password.length < 8) {
      console.warn(
        `[SEED] Password ${member.label} belum diset (min 8 karakter) — bootstrap ${member.role} DILEWATI. Contoh ada di .env.example.`
      );
      continue;
    }
    const { Argon2PasswordHasher } = await import(
      "../src/modules/auth/infra/password-hasher"
    );
    const hasher = new Argon2PasswordHasher();
    const passwordHash = await hasher.hash(member.password);
    const user = await prisma.user.upsert({
      where: { email: member.email },
      update: {
        passwordHash,
        role: member.role,
        emailVerifiedAt: new Date(),
        deletedAt: null,
      },
      create: {
        email: member.email,
        passwordHash,
        role: member.role,
        preferredLocale: "id",
        emailVerifiedAt: new Date(),
      },
    });
    ids[member.role] = user.id;
    console.log(
      `[SEED] ${member.label} bootstrap OK: ${member.email} (password tidak dicetak)`
    );
  }
  return ids;
}

/**
 * MOD-02 (US-01/02/03/18): realistic Klojen listings with a deliberate
 * verificationStatus mix so the public flow (D4 verified-only) and the admin
 * verification workflow are both demonstrable without manual data entry.
 * Every row is seeded with isDummySeed: false (production guard stays above).
 */
const placeSeeds: PlaceSeed[] = [
  {
    slug: "alun-alun-kota-malang",
    name: "Alun-Alun Kota Malang",
    descriptionId:
      "Alun-alun utama Kota Malang di jantung Kecamatan Klojen; lapangan terbuka, taman, dan ruang publik untuk warga dan wisatawan.",
    descriptionEn:
      "Malang's main city square in the heart of Klojen; an open lawn, park, and public space for residents and visitors.",
    address: "Jl. Merdeka Selatan, Kauman, Kec. Klojen, Kota Malang",
    latitude: -7.9772,
    longitude: 112.6306,
    openingHoursJson: { days: ["Setiap hari"], open: "06:00", close: "22:00" },
    isHalal: false,
    hasParking: false,
    categorySlug: "taman-ruang-publik",
    accessibility: {
      wheelchairAccessible: true,
      accessibleToilet: true,
      rampAvailable: false,
      disabledParking: false,
      notesId: "Area lapangan datar dan dapat dilalui kursi roda; toilet umum aksesibel di sisi utara.",
    },
    status: "VERIFIED",
    verifiedDaysAgo: 5,
    visitMethod: "on_site",
    cashCostIdr: 25000,
    effortMinutes: 45,
  },
  {
    slug: "tugu-kobong-malang",
    name: "Tugu Kobong Malang",
    descriptionId:
      "Monumen tugu bersejarah penanda nol kilometer Kota Malang, dikelilingi taman kecil di persimpangan Jalan Tugu.",
    descriptionEn:
      "Historic monument marking Malang's zero point, surrounded by a small garden at the Tugu junction.",
    address: "Jl. Pahlawan / Jl. Tugu, Kec. Klojen, Kota Malang",
    latitude: -7.9762,
    longitude: 112.6322,
    openingHoursJson: { days: ["Setiap hari"], open: "00:00", close: "23:59" },
    isHalal: false,
    hasParking: false,
    categorySlug: "wisata-budaya",
    accessibility: {
      wheelchairAccessible: true,
      accessibleToilet: false,
      rampAvailable: false,
      disabledParking: false,
      notesId: "Trotoar di sekitar tugu cukup lebar untuk kursi roda.",
    },
    status: "VERIFIED",
    verifiedDaysAgo: 9,
    visitMethod: "on_site",
    cashCostIdr: 15000,
    effortMinutes: 30,
  },
  {
    slug: "balai-kota-malang",
    name: "Balai Kota Malang",
    descriptionId:
      "Gedung balai kota bergaya kolonial di Jalan Walikota Mustajab; contoh arsitektur bersejarah Kecamatan Klojen.",
    descriptionEn:
      "Colonial-style city hall on Walikota Mustajab street; a fine example of Klojen's historic architecture.",
    address: "Jl. Walikota Mustajab No. 11, Kec. Klojen, Kota Malang",
    latitude: -7.9727,
    longitude: 112.6301,
    openingHoursJson: { days: ["Sen", "Sel", "Rab", "Kam", "Jum"], open: "08:00", close: "16:00" },
    isHalal: false,
    hasParking: true,
    categorySlug: "wisata-budaya",
    accessibility: {
      wheelchairAccessible: true,
      accessibleToilet: true,
      rampAvailable: true,
      disabledParking: true,
      notesId: "Ramp masuk gedung, toilet aksesibel, dan parkir disabilitas tersedia.",
    },
    status: "VERIFIED",
    verifiedDaysAgo: 14,
    visitMethod: "on_site",
    cashCostIdr: 30000,
    effortMinutes: 50,
  },
  {
    slug: "gereja-kayutaram-malang",
    name: "Gereja Kayutaram Malang",
    descriptionId:
      "Gereja bersejarah di kawasan Jalan Kawi dengan arsitektur khas era kolonial; landmark ibadah di Klojen.",
    descriptionEn:
      "Historic church in the Kawi street area with distinctive colonial-era architecture; a Klojen worship landmark.",
    address: "Jl. Kawi, Kauman, Kec. Klojen, Kota Malang",
    latitude: -7.98,
    longitude: 112.6288,
    openingHoursJson: { days: ["Min"], open: "07:00", close: "12:00" },
    isHalal: false,
    hasParking: false,
    categorySlug: "wisata-budaya",
    accessibility: {
      wheelchairAccessible: true,
      accessibleToilet: false,
      rampAvailable: true,
      disabledParking: false,
      notesId: "Ramp samping tersedia menuju ruang ibadah.",
    },
    status: "VERIFIED",
    verifiedDaysAgo: 7,
    visitMethod: "phone",
    cashCostIdr: 0,
    effortMinutes: 20,
  },
  {
    slug: "kampung-kauman-heritage",
    name: "Kampung Kauman Heritage Walk",
    descriptionId:
      "Kawasan kampung bersejarah di belakang Masjid Agung dengan rumah indies tua, mural, dan kedai kecil.",
    descriptionEn:
      "Historic village quarter behind the Grand Mosque featuring old Indies houses, murals, and small cafés.",
    address: "Lorong Kauman, Kec. Klojen, Kota Malang",
    latitude: -7.9806,
    longitude: 112.6298,
    openingHoursJson: { days: ["Setiap hari"], open: "07:00", close: "18:00" },
    isHalal: false,
    hasParking: false,
    categorySlug: "wisata-budaya",
    accessibility: {
      wheelchairAccessible: false,
      accessibleToilet: false,
      rampAvailable: false,
      disabledParking: false,
      notesId: "Gang sempit; sebagian jalur belum ramah kursi roda.",
    },
    status: "VERIFIED",
    verifiedDaysAgo: 21,
    visitMethod: "on_site",
    cashCostIdr: 20000,
    effortMinutes: 40,
  },
  {
    slug: "jalan-ijen-heritage-walk",
    name: "Jalan Ijen Heritage Walk",
    descriptionId:
      "Jalan protokol bersejarah dengan trotoar bergambar bunga, rumah era kolonial, dan kawasan kuliner sore hari.",
    descriptionEn:
      "Heritage boulevard with flower-patterned sidewalks, colonial-era houses, and an evening culinary scene.",
    address: "Jl. Ijen, Kec. Klojen, Kota Malang",
    latitude: -7.9799,
    longitude: 112.6251,
    openingHoursJson: { days: ["Setiap hari"], open: "05:00", close: "21:00" },
    isHalal: false,
    hasParking: false,
    categorySlug: "wisata-budaya",
    accessibility: {
      wheelchairAccessible: true,
      accessibleToilet: false,
      rampAvailable: false,
      disabledParking: false,
      notesId: "Trotoar datar dan lebar; ramah untuk kursi roda di sisi timur.",
    },
    status: "VERIFIED",
    verifiedDaysAgo: 12,
    visitMethod: "on_site",
    cashCostIdr: 15000,
    effortMinutes: 35,
  },
  {
    slug: "toko-oen-malang",
    name: "Toko Oen Malang",
    descriptionId:
      "Rumah makan dan es krim legendaris sejak era kolonial; interior klasik dan sajian kuliner khas Malang.",
    descriptionEn:
      "Legendary colonial-era restaurant and ice cream parlour; classic interior and Malang culinary staples.",
    address: "Jl. Kawi Atas, Kauman, Kec. Klojen, Kota Malang",
    latitude: -7.9797,
    longitude: 112.6284,
    openingHoursJson: { days: ["Setiap hari"], open: "11:00", close: "21:00" },
    isHalal: false,
    hasParking: false,
    categorySlug: "kuliner-khas",
    accessibility: {
      wheelchairAccessible: true,
      accessibleToilet: false,
      rampAvailable: true,
      disabledParking: false,
      notesId: "Ramp masuk pendek; ruang duduk cukup luas untuk kursi roda.",
    },
    status: "VERIFIED",
    verifiedDaysAgo: 3,
    visitMethod: "on_site",
    cashCostIdr: 35000,
    effortMinutes: 55,
  },
  {
    slug: "angkringan-alun-alun-malang",
    name: "Angkringan Alun-Alun Malang",
    descriptionId:
      "Angkringan lesehan murah meriah di sekitar alun-alun; favorit mahasiswa untuk makan malam dan nongkrong.",
    descriptionEn:
      "Cheap street-side food carts around the city square; a student favourite for late dinners and hanging out.",
    address: "Sisi timur Alun-Alun, Jl. Merdeka Utara, Kec. Klojen, Kota Malang",
    latitude: -7.977,
    longitude: 112.631,
    openingHoursJson: { days: ["Setiap hari"], open: "17:00", close: "23:00" },
    isHalal: true,
    hasParking: false,
    categorySlug: "kuliner-mahasiswa",
    accessibility: {
      wheelchairAccessible: false,
      accessibleToilet: false,
      rampAvailable: false,
      disabledParking: false,
      notesId: "Konsep lesehan; permukaan trotoar cukup rata namun kursi rendah.",
    },
    status: "VERIFIED",
    verifiedDaysAgo: 6,
    visitMethod: "on_site",
    cashCostIdr: 10000,
    effortMinutes: 25,
  },
  {
    slug: "kawasan-kuliner-kawi-atas",
    name: "Kawasan Kuliner Jalan Kawi Atas",
    descriptionId:
      "Deretan kedai, kafe, dan rumah makan di Jalan Kawi Atas; pusat kuliner malam yang ramai di Klojen.",
    descriptionEn:
      "A strip of cafés and eateries along Kawi Atas street; a lively Klojen night-time food destination.",
    address: "Jl. Kawi Atas, Kec. Klojen, Kota Malang",
    latitude: -7.9793,
    longitude: 112.6266,
    openingHoursJson: { days: ["Setiap hari"], open: "10:00", close: "23:00" },
    isHalal: true,
    hasParking: false,
    categorySlug: "kuliner-khas",
    accessibility: {
      wheelchairAccessible: true,
      accessibleToilet: false,
      rampAvailable: true,
      disabledParking: false,
      notesId: "Trotoar menyatu dengan kedai; sebagian gerai punya ramp masuk.",
    },
    status: "VERIFIED",
    verifiedDaysAgo: 18,
    visitMethod: "on_site",
    cashCostIdr: 20000,
    effortMinutes: 45,
  },
  {
    slug: "pasar-besar-malang",
    name: "Pasar Besar Malang",
    descriptionId:
      "Pasar induk tradisional di kawasan Jalan Basuki Rahmat; pusat belanja bahan pangan dan kuliner khas Malang.",
    descriptionEn:
      "Malang's main traditional market near Basuki Rahmat street; a hub for groceries and local culinary ingredients.",
    address: "Jl. Jenderal Basuki Rahmat, Kec. Klojen, Kota Malang",
    latitude: -7.9718,
    longitude: 112.6326,
    openingHoursJson: { days: ["Setiap hari"], open: "05:00", close: "17:00" },
    isHalal: true,
    hasParking: false,
    categorySlug: "kuliner-khas",
    accessibility: {
      wheelchairAccessible: false,
      accessibleToilet: false,
      rampAvailable: false,
      disabledParking: false,
      notesId: "Lorong sempit dan lantai basah; belum layak untuk kursi roda.",
    },
    status: "UNVERIFIED",
    verifiedDaysAgo: null,
  },
  {
    slug: "warung-makan-merdeka",
    name: "Warung Makan Merdeka",
    descriptionId:
      "Warung nasi rumahan dekat Jalan Merdeka; menu harian murah yang ramah dompet mahasiswa.",
    descriptionEn:
      "Home-style rice stall near Merdeka street; cheap daily menus that are gentle on student budgets.",
    address: "Jl. Merdeka, Kec. Klojen, Kota Malang",
    latitude: -7.9755,
    longitude: 112.6318,
    openingHoursJson: { days: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab"], open: "07:00", close: "20:00" },
    isHalal: true,
    hasParking: false,
    categorySlug: "kuliner-mahasiswa",
    accessibility: {
      wheelchairAccessible: true,
      accessibleToilet: false,
      rampAvailable: false,
      disabledParking: false,
      notesId: "Pintu masuk datar dari trotoar; meja cukup tinggi untuk kursi roda.",
    },
    status: "PENDING",
    verifiedDaysAgo: null,
  },
  {
    slug: "rumah-makan-tugu-klojen",
    name: "Rumah Makan Tugu Klojen",
    descriptionId:
      "Rumah makan keluarga dekat kawasan Tugu dengan menu Jawa Timur; fasilitas cukup lengkap namun data verifikasi sudah tua.",
    descriptionEn:
      "Family restaurant near the Tugu area serving East Javanese dishes; facilities are complete but its verification data is stale.",
    address: "Jl. Tugu, Kec. Klojen, Kota Malang",
    latitude: -7.9759,
    longitude: 112.6328,
    openingHoursJson: { days: ["Setiap hari"], open: "09:00", close: "21:00" },
    isHalal: true,
    hasParking: true,
    categorySlug: "kuliner-khas",
    accessibility: {
      wheelchairAccessible: true,
      accessibleToilet: true,
      rampAvailable: true,
      disabledParking: true,
      notesId: "Fasilitas aksesibilitas lengkap; menunggu kunjungan verifikasi ulang kurator.",
    },
    status: "EXPIRED",
    verifiedDaysAgo: 420,
  },
];

function placeSeedData(
  seed: PlaceSeed,
  districtId: string,
  categoryId: string
) {
  return {
    name: seed.name,
    descriptionId: seed.descriptionId,
    descriptionEn: seed.descriptionEn,
    address: seed.address,
    latitude: seed.latitude,
    longitude: seed.longitude,
    openingHoursJson: seed.openingHoursJson,
    isHalal: seed.isHalal,
    hasParking: seed.hasParking,
    verificationStatus: seed.status,
    lastVerifiedAt:
      seed.verifiedDaysAgo != null
        ? new Date(Date.now() - seed.verifiedDaysAgo * DAY_MS)
        : null,
    isDummySeed: false,
    districtId,
    categoryId,
  };
}

async function upsertPlace(
  prisma: PrismaClient,
  seed: PlaceSeed,
  districtId: string,
  categoryId: string
) {
  const data = placeSeedData(seed, districtId, categoryId);
  return prisma.place.upsert({
    where: { slug: seed.slug },
    update: { ...data },
    create: { slug: seed.slug, ...data },
  });
}

async function upsertAccessibility(
  prisma: PrismaClient,
  placeId: string,
  accessibility: AccessibilitySeed
) {
  await prisma.accessibilityProfile.upsert({
    where: { placeId },
    update: { ...accessibility },
    create: { placeId, ...accessibility },
  });
}

interface VerifiedPlaceContext {
  placeId: string;
  verifiedAt: Date;
  kuratorId: string | undefined;
}

async function ensureVerificationVisit(
  prisma: PrismaClient,
  seed: PlaceSeed,
  ctx: VerifiedPlaceContext
) {
  const visitCount = await prisma.verificationVisit.count({
    where: { placeId: ctx.placeId },
  });
  if (visitCount > 0) {
    return;
  }
  await prisma.verificationVisit.create({
    data: {
      placeId: ctx.placeId,
      method: seed.visitMethod ?? "on_site",
      verifiedById: ctx.kuratorId ?? null,
      visitedAt: ctx.verifiedAt,
      cashCostIdr: seed.cashCostIdr ?? 25000,
      effortMinutesJson: { total: seed.effortMinutes ?? 45 },
    },
  });
}

async function ensureAuditLog(
  prisma: PrismaClient,
  ctx: VerifiedPlaceContext
) {
  const auditCount = await prisma.auditLog.count({
    where: {
      entityType: "PLACE",
      entityId: ctx.placeId,
      action: "STATUS_CHANGED",
    },
  });
  if (auditCount > 0) {
    return;
  }
  await prisma.auditLog.create({
    data: {
      entityType: "PLACE",
      entityId: ctx.placeId,
      action: "STATUS_CHANGED",
      oldStatus: "UNVERIFIED",
      newStatus: "VERIFIED",
      reason: "Dev seed: bootstrap verifikasi kurator (data dev saja).",
      actorId: ctx.kuratorId ?? null,
      createdAt: ctx.verifiedAt,
    },
  });
}

async function seedPlaces(
  prisma: PrismaClient,
  kuratorId: string | undefined
): Promise<void> {
  const district = await prisma.district.findUniqueOrThrow({
    where: { slug: "klojen" },
  });
  const categorySlugs = Array.from(
    new Set(placeSeeds.map((place) => place.categorySlug))
  );
  const categories = await prisma.category.findMany({
    where: { slug: { in: categorySlugs } },
  });
  const categoryBySlug = new Map(categories.map((c) => [c.slug, c.id]));

  for (const seed of placeSeeds) {
    const categoryId = categoryBySlug.get(seed.categorySlug);
    if (!categoryId) {
      console.warn(`[SEED] Kategori ${seed.categorySlug} tidak ditemukan — ${seed.slug} DILEWATI.`);
      continue;
    }
    const place = await upsertPlace(prisma, seed, district.id, categoryId);
    await upsertAccessibility(prisma, place.id, seed.accessibility);
    const lastVerifiedAt = place.lastVerifiedAt;
    if (seed.status !== "VERIFIED" || !lastVerifiedAt) {
      continue;
    }
    const ctx: VerifiedPlaceContext = {
      placeId: place.id,
      verifiedAt: lastVerifiedAt,
      kuratorId,
    };
    await ensureVerificationVisit(prisma, seed, ctx);
    await ensureAuditLog(prisma, ctx);
  }
  console.log(
    `[SEED] Tempat Klojen siap: ${placeSeeds.length} listing (9 VERIFIED, 1 UNVERIFIED, 1 PENDING, 1 EXPIRED) + profil aksesibilitas + kunjungan verifikasi + audit log.`
  );
}

async function main() {
  console.log("Seeding Kota Malang reference districts & categories (DEV ONLY)...");

  const districts = [
    { slug: "klojen", name: "Klojen" },
    { slug: "blimbing", name: "Blimbing" },
    { slug: "lowokwaru", name: "Lowokwaru" },
    { slug: "sukun", name: "Sukun" },
    { slug: "kedungkandang", name: "Kedungkandang" },
  ];

  for (const district of districts) {
    await prisma.district.upsert({
      where: { slug: district.slug },
      update: { name: district.name },
      create: district,
    });
  }

  const categories = [
    { slug: "wisata-budaya", nameId: "Wisata Budaya & Sejarah", nameEn: "Cultural & Heritage", isStudent: false },
    { slug: "kuliner-khas", nameId: "Kuliner Khas Malang", nameEn: "Local Culinary", isStudent: false },
    { slug: "taman-ruang-publik", nameId: "Taman & Ruang Publik", nameEn: "Parks & Public Spaces", isStudent: false },
    { slug: "kuliner-mahasiswa", nameId: "Kuliner Ramah Mahasiswa", nameEn: "Budget & Student Dining", isStudent: true },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  // ── S2 Akun: bootstrap staf admin/kurator/editor (DEV ONLY — guard produksi di atas) ──
  const staffIds = await seedStaffUsers(prisma);

  // ── MOD-02: listing Klojen + profil aksesibilitas + data verifikasi ──
  await seedPlaces(prisma, staffIds.kurator);

  console.log("Seed complete.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
