import { Appointment, Prisma } from "@prisma/client";
import { prisma } from "./lib/prisma";

export type BookAppointmentInput = {
  patientId: number;
  doctorId: number;
  scheduledAt: Date;
  notes?: string;
};

export type AppointmentWithRelations = Prisma.AppointmentGetPayload<{
  include: {
    patient: true;
    doctor: true;
  };
}>;

export async function bookAppointment(
  input: BookAppointmentInput
): Promise<AppointmentWithRelations> {
  return prisma.appointment.create({
    data: {
      scheduledAt: input.scheduledAt,
      notes: input.notes,
      status: "scheduled",
      patient: { connect: { id: input.patientId } },
      doctor: { connect: { id: input.doctorId } }
    },
    include: {
      patient: true,
      doctor: true
    }
  });
}

export async function getAppointmentFull(
  id: number
): Promise<AppointmentWithRelations | null> {
  return prisma.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true
    }
  });
}

export async function getDoctorUpcomingAppointments(
  doctorId: number,
  from: Date = new Date()
): Promise<AppointmentWithRelations[]> {
  return prisma.appointment.findMany({
    where: {
      doctorId,
      scheduledAt: { gte: from },
      status: "scheduled"
    },
    include: {
      patient: true,
      doctor: true
    },
    orderBy: { scheduledAt: "asc" }
  });
}

export async function setAppointmentStatus(
  id: number,
  status: string
): Promise<Appointment> {
  return prisma.appointment.update({
    where: { id },
    data: { status }
  });
}

export async function cancelAllPatientAppointments(
  patientId: number
): Promise<Prisma.BatchPayload> {
  return prisma.appointment.updateMany({
    where: {
      patientId,
      status: "scheduled"
    },
    data: {
      status: "cancelled"
    }
  });
}

export async function deleteAppointment(id: number): Promise<Appointment> {
  return prisma.appointment.delete({ where: { id } });
}
