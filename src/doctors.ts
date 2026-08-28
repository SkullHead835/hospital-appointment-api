import { Doctor } from "@prisma/client";
import { prisma } from "./lib/prisma";

export type CreateDoctorInput = {
  name: string;
  department: string;
  specialisation: string;
};

export async function createDoctor(input: CreateDoctorInput): Promise<Doctor> {
  return prisma.doctor.create({ data: input });
}

export async function getDoctor(id: number): Promise<Doctor | null> {
  return prisma.doctor.findUnique({ where: { id } });
}

export async function listDoctorsBySpecialty(specialisation: string): Promise<Doctor[]> {
  return prisma.doctor.findMany({
    where: {
      specialisation: {
        contains: specialisation,
        mode: "insensitive"
      }
    },
    orderBy: { name: "asc" }
  });
}

export async function deleteDoctor(id: number): Promise<Doctor> {
  return prisma.doctor.delete({ where: { id } });
}
