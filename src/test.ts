import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient
} from "./patients";
import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor
} from "./doctors";
import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment
} from "./appointments";
import { prisma } from "./lib/prisma";

async function main(): Promise<void> {
  console.log("=== Hospital Appointment CRUD Test ===");

  const patient = await createPatient({
    name: "Test Patient",
    dateOfBirth: new Date("2000-01-10"),
    phone: "9000000001",
    email: `test.patient.${Date.now()}@example.com`
  });
  console.log("createPatient:", patient);

  const fetchedPatient = await getPatient(patient.id);
  console.log("getPatient:", fetchedPatient);

  const searchedPatients = await searchPatients("Test Patient");
  console.log("searchPatients:", searchedPatients);

  const updatedPatient = await updatePatientPhone(patient.id, "9000000002");
  console.log("updatePatientPhone:", updatedPatient);

  const doctor = await createDoctor({
    name: "Dr. Test Doctor",
    department: "General Medicine",
    specialisation: "General Medicine"
  });
  console.log("createDoctor:", doctor);

  const fetchedDoctor = await getDoctor(doctor.id);
  console.log("getDoctor:", fetchedDoctor);

  const specialtyDoctors = await listDoctorsBySpecialty("General");
  console.log("listDoctorsBySpecialty:", specialtyDoctors);

  const appointment = await bookAppointment({
    patientId: patient.id,
    doctorId: doctor.id,
    scheduledAt: new Date(Date.now() + 72 * 60 * 60 * 1000),
    notes: "CRUD test appointment"
  });
  console.log("bookAppointment:", appointment);

  const fullAppointment = await getAppointmentFull(appointment.id);
  console.log("getAppointmentFull:", fullAppointment);

  const upcoming = await getDoctorUpcomingAppointments(doctor.id);
  console.log("getDoctorUpcomingAppointments:", upcoming);

  const completed = await setAppointmentStatus(appointment.id, "completed");
  console.log("setAppointmentStatus:", completed);

  const cancelled = await cancelAllPatientAppointments(patient.id);
  console.log("cancelAllPatientAppointments:", cancelled);

  const secondAppointment = await bookAppointment({
    patientId: patient.id,
    doctorId: doctor.id,
    scheduledAt: new Date(Date.now() + 96 * 60 * 60 * 1000),
    notes: "Appointment to test deletion"
  });
  console.log("second bookAppointment:", secondAppointment);

  const deletedAppointment = await deleteAppointment(secondAppointment.id);
  console.log("deleteAppointment:", deletedAppointment);

  const deletedDoctor = await deleteDoctor(doctor.id);
  console.log("deleteDoctor:", deletedDoctor);

  const deletedPatient = await deletePatient(patient.id);
  console.log("deletePatient:", deletedPatient);

  console.log("=== All CRUD functions executed successfully ===");
}

main()
  .catch((error: unknown) => {
    console.error("Test failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
