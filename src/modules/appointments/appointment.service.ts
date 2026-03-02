import { PrismaClient, Appointment, AppointmentStatus } from "@prisma/client";
import { ApiError } from "../../core/ApiError";

const prisma = new PrismaClient();

export class AppointmentService {
  async createAppointment(data: any): Promise<Appointment> {
    const { dentistId, patientId, dateTime, notes } = data;
    const appointmentDate = new Date(dateTime);

    // Check availability (assume 30 min slots for simplicity, or check strict overlap)
    // Here we check if the dentist has an appointment within 30 mins of the requested time
    const existingAppointment = await prisma.appointment.findFirst({
      where: {
        dentistId,
        dateTime: {
          gte: new Date(appointmentDate.getTime() - 29 * 60000), // 29 mins before
          lte: new Date(appointmentDate.getTime() + 29 * 60000), // 29 mins after
        },
        status: {
          not: AppointmentStatus.CANCELLED,
        },
      },
    });

    if (existingAppointment) {
      throw new ApiError(400, "Dentist is not available at this time");
    }

    // Check if patient exists
    const patient = await prisma.patient.findUnique({
      where: { id: patientId },
    });
    if (!patient || patient.isDeleted) {
      throw new ApiError(404, "Patient not found");
    }

    return await prisma.appointment.create({
      data: {
        dentistId,
        patientId,
        dateTime: appointmentDate,
        notes,
        status: AppointmentStatus.SCHEDULED,
      },
      include: {
        dentist: { select: { id: true, name: true, email: true } },
        patient: { select: { id: true, firstName: true, lastName: true } },
      },
    });
  }

  async getAppointments(filters: any): Promise<Appointment[]> {
    const { startDate, endDate, dentistId, patientId } = filters;

    const where: any = {};

    if (startDate && endDate) {
      where.dateTime = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      };
    }

    if (dentistId) where.dentistId = dentistId;
    if (patientId) where.patientId = patientId;

    return await prisma.appointment.findMany({
      where,
      orderBy: { dateTime: "asc" },
      include: {
        dentist: { select: { id: true, name: true } },
        patient: { select: { id: true, firstName: true, lastName: true } },
      },
    });
  }

  async updateStatus(
    id: string,
    status: AppointmentStatus,
  ): Promise<Appointment> {
    const appointment = await prisma.appointment.findUnique({ where: { id } });
    if (!appointment) {
      throw new ApiError(404, "Appointment not found");
    }

    return await prisma.appointment.update({
      where: { id },
      data: { status },
    });
  }
}
