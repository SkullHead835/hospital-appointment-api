import { Patient } from "@prisma/client";
import { prisma } from "./lib/prisma";

export type CreatePatientInput = {
  name: string;
  dateOfBirth: Date;
  phone: string;
  email: string;
};

export async function createPatient(input: CreatePatientInput): Promise<Patient> {
  return prisma.patient.create({ data: input });
}

export async function getPatient(id: number): Promise<Patient | null> {
  return prisma.patient.findUnique({ where: { id } });
}

export async function searchPatients(search: string): Promise<Patient[]> {
  return prisma.patient.findMany({
    where: {
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { phone: { contains: search, mode: "insensitive" } }
      ]
    },
    orderBy: { name: "asc" }
  });
}

export async function updatePatientPhone(id: number, phone: string): Promise<Patient> {
  return prisma.patient.update({
    where: { id },
    data: { phone }
  });
}

export async function deletePatient(id: number): Promise<Patient> {
  return prisma.patient.delete({ where: { id } });
}
