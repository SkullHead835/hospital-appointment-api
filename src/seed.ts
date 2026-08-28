import { prisma } from "./lib/prisma";

async function main(): Promise<void> {
  await prisma.appointment.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.patient.deleteMany();

  const patient1 = await prisma.patient.create({
    data: {
      name: "Arjun Kumar",
      dateOfBirth: new Date("1998-04-15"),
      phone: "9876543210",
      email: "arjun.kumar@example.com"
    }
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: "Meera Nair",
      dateOfBirth: new Date("2001-09-21"),
      phone: "9876501234",
      email: "meera.nair@example.com"
    }
  });

  const doctor1 = await prisma.doctor.create({
    data: {
      name: "Dr. Ananya Rao",
      department: "Cardiology",
      specialisation: "Cardiology"
    }
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: "Dr. Rahul Menon",
      department: "Orthopedics",
      specialisation: "Orthopedics"
    }
  });

  await prisma.appointment.createMany({
    data: [
      {
        patientId: patient1.id,
        doctorId: doctor1.id,
        scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        status: "scheduled",
        notes: "Routine cardiac consultation"
      },
      {
        patientId: patient2.id,
        doctorId: doctor2.id,
        scheduledAt: new Date(Date.now() + 48 * 60 * 60 * 1000),
        status: "scheduled",
        notes: "Follow-up consultation"
      }
    ]
  });

  console.log("Seed completed successfully.");
  console.log({ patients: 2, doctors: 2, appointments: 2 });
}

main()
  .catch((error: unknown) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
