import { Request, Response, NextFunction } from "express";
import { PrescriptionService } from "./prescription.service";
import { asyncHandler } from "../../core/asyncHandler";
import { ApiResponse } from "../../core/ApiResponse";

const prescriptionService = new PrescriptionService();

export const addPrescription = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const prescription = await prescriptionService.addPrescription(req.body);
    res
      .status(201)
      .json(
        new ApiResponse(201, prescription, "Prescription added successfully"),
      );
  },
);

export const getPrescriptionsByTreatment = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const treatmentId = req.params.treatmentId as string;
    const prescriptions =
      await prescriptionService.getPrescriptionsByTreatment(treatmentId);
    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          prescriptions,
          "Prescriptions retrieved successfully",
        ),
      );
  },
);
