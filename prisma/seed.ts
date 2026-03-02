import {
  PrismaClient,
  Role,
  AppointmentStatus,
  PaymentMethod,
} from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create Admin
  const adminPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@dental.com" },
    update: {},
    create: {
      email: "admin@dental.com",
      name: "Admin User",
      password: adminPassword,
      role: Role.ADMIN,
    },
  });

  // Create Dentist
  const dentistPassword = await bcrypt.hash("dentist123", 10);
  const dentist = await prisma.user.upsert({
    where: { email: "dentist@dental.com" },
    update: {},
    create: {
      email: "dentist@dental.com",
      name: "Dr. Smith",
      password: dentistPassword,
      role: Role.DENTIST,
    },
  });

  // Create Receptionist
  const receptionistPassword = await bcrypt.hash("receptionist123", 10);
  const receptionist = await prisma.user.upsert({
    where: { email: "reception@dental.com" },
    update: {},
    create: {
      email: "reception@dental.com",
      name: "Receptionist Jane",
      password: receptionistPassword,
      role: Role.RECEPTIONIST,
    },
  });

  console.log({ admin, dentist, receptionist });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
