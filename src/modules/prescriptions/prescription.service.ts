import { PrismaClient, Prescription } from "@prisma/client";
import { ApiError } from "../../core/ApiError";

const prisma = new PrismaClient();

export class PrescriptionService {
  async addPrescription(data: any): Promise<Prescription> {
    const { treatmentId, medicationName, dosage, duration, instructions } =
      data;

    const treatment = await prisma.treatment.findUnique({
      where: { id: treatmentId },
    });
    if (!treatment) {
      throw new ApiError(404, "Treatment not found");
    }

    return await prisma.prescription.create({
      data: {
        treatmentId,
        medicationName,
        dosage,
        duration,
        instructions,
      },
    });
  }

  async getPrescriptionsByTreatment(
    treatmentId: string,
  ): Promise<Prescription[]> {
    return await prisma.prescription.findMany({
      where: { treatmentId },
    });
  }
}
