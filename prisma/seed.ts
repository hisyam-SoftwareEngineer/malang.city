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

async function seedAdminUser(prisma: PrismaClient): Promise<void> {
  const adminEmail = process.env.DEV_ADMIN_EMAIL ?? "admin@malang.city.local";
  const adminPassword = process.env.DEV_ADMIN_PASSWORD;
  if (!adminPassword || adminPassword.length < 8) {
    console.warn(
      "[SEED] DEV_ADMIN_PASSWORD belum diset (min 8 karakter) — admin bootstrap DILEWATI. Contoh ada di .env.example."
    );
    return;
  }
  const { Argon2PasswordHasher } = await import(
    "../src/modules/auth/infra/password-hasher"
  );
  const hasher = new Argon2PasswordHasher();
  const passwordHash = await hasher.hash(adminPassword);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      passwordHash,
      role: "admin",
      emailVerifiedAt: new Date(),
      deletedAt: null,
    },
    create: {
      email: adminEmail,
      passwordHash,
      role: "admin",
      preferredLocale: "id",
      emailVerifiedAt: new Date(),
    },
  });
  console.log(`[SEED] Admin bootstrap OK: ${adminEmail} (password tidak dicetak)`);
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

  // ── S2 Akun: bootstrap admin pertama (DEV ONLY — guard produksi di atas) ──
  await seedAdminUser(prisma);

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

