import { Request, Response, NextFunction } from "express";
import { TreatmentService } from "./treatment.service";
import { asyncHandler } from "../../core/asyncHandler";
import { ApiResponse } from "../../core/ApiResponse";

const treatmentService = new TreatmentService();

export const addTreatment = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const treatment = await treatmentService.addTreatment(req.body);
    res
      .status(201)
      .json(new ApiResponse(201, treatment, "Treatment added successfully"));
  },
);

export const getTreatmentsByPatient = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const patientId = req.params.patientId as string;
    const treatments = await treatmentService.getTreatmentsByPatient(patientId);
    res
      .status(200)
      .json(
        new ApiResponse(200, treatments, "Treatments retrieved successfully"),
      );
  },
);

export const getTreatmentById = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id as string;
    const treatment = await treatmentService.getTreatmentById(id);
    res
      .status(200)
      .json(
        new ApiResponse(200, treatment, "Treatment retrieved successfully"),
      );
  },
);
