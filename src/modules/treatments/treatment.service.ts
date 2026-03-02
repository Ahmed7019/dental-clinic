import { PrismaClient, Treatment } from "@prisma/client";
import { ApiError } from "../../core/ApiError";

const prisma = new PrismaClient();

export class TreatmentService {
  async addTreatment(data: any): Promise<Treatment> {
    const {
      appointmentId,
      patientId,
      description,
      diagnosis,
      procedureType,
      cost,
      notes,
    } = data;

    // Verify appointment exists
    const appointment = await prisma.appointment.findUnique({
      where: { id: appointmentId },
    });
    if (!appointment) {
      throw new ApiError(404, "Appointment not found");
    }

    return await prisma.treatment.create({
      data: {
        appointmentId,
        patientId,
        description,
        diagnosis,
        procedureType,
        cost,
        notes,
      },
    });
  }

  async getTreatmentsByPatient(patientId: string): Promise<Treatment[]> {
    return await prisma.treatment.findMany({
      where: { patientId },
      orderBy: { createdAt: "desc" },
      include: {
        prescriptions: true,
      },
    });
  }

  async getTreatmentById(id: string): Promise<Treatment> {
    const treatment = await prisma.treatment.findUnique({
      where: { id },
      include: { prescriptions: true },
    });

    if (!treatment) {
      throw new ApiError(404, "Treatment not found");
    }
    return treatment;
  }
}
