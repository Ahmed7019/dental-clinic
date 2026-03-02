import { PrismaClient, Patient } from "@prisma/client";
import { ApiError } from "../../core/ApiError";

const prisma = new PrismaClient();

export class PatientService {
  async createPatient(data: any): Promise<Patient> {
    return await prisma.patient.create({
      data,
    });
  }

  async getPatientById(id: string): Promise<Patient> {
    const patient = await prisma.patient.findUnique({
      where: { id },
      include: {
        appointments: {
          orderBy: { dateTime: "desc" },
          take: 5,
        },
        treatments: {
          orderBy: { createdAt: "desc" },
          take: 5,
        },
      },
    });

    if (!patient) {
      throw new ApiError(404, "Patient not found");
    }

    if (patient.isDeleted) {
      throw new ApiError(404, "Patient not found (deleted)");
    }

    return patient;
  }

  async updatePatient(id: string, data: any): Promise<Patient> {
    const patient = await prisma.patient.findUnique({ where: { id } });
    if (!patient || patient.isDeleted) {
      throw new ApiError(404, "Patient not found");
    }

    return await prisma.patient.update({
      where: { id },
      data,
    });
  }

  async deletePatient(id: string): Promise<Patient> {
    const patient = await prisma.patient.findUnique({ where: { id } });
    if (!patient || patient.isDeleted) {
      throw new ApiError(404, "Patient not found");
    }

    // Soft delete
    return await prisma.patient.update({
      where: { id },
      data: { isDeleted: true },
    });
  }

  async getAllPatients(
    page = 1,
    limit = 10,
    search = "",
  ): Promise<{ patients: Patient[]; total: number }> {
    const skip = (page - 1) * limit;

    const where: any = {
      isDeleted: false,
    };

    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: "insensitive" } },
        { lastName: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { phone: { contains: search, mode: "insensitive" } },
      ];
    }

    const [patients, total] = await Promise.all([
      prisma.patient.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.patient.count({ where }),
    ]);

    return { patients, total };
  }
}
