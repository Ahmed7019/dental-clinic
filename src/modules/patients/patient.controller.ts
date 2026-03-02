import { Request, Response, NextFunction } from "express";
import { PatientService } from "./patient.service";
import { asyncHandler } from "../../core/asyncHandler";
import { ApiResponse } from "../../core/ApiResponse";

const patientService = new PatientService();

export const createPatient = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const patient = await patientService.createPatient(req.body);
    res
      .status(201)
      .json(new ApiResponse(201, patient, "Patient created successfully"));
  },
);

export const getPatientById = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id as string;
    const patient = await patientService.getPatientById(id);
    res
      .status(200)
      .json(new ApiResponse(200, patient, "Patient retrieved successfully"));
  },
);

export const updatePatient = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id as string;
    const patient = await patientService.updatePatient(id, req.body);
    res
      .status(200)
      .json(new ApiResponse(200, patient, "Patient updated successfully"));
  },
);

export const deletePatient = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id as string;
    await patientService.deletePatient(id);
    res
      .status(200)
      .json(new ApiResponse(200, null, "Patient deleted successfully"));
  },
);

export const getAllPatients = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = (req.query.search as string) || "";

    const result = await patientService.getAllPatients(page, limit, search);
    res
      .status(200)
      .json(new ApiResponse(200, result, "Patients retrieved successfully"));
  },
);
