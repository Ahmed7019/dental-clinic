import { Router } from "express";
import * as prescriptionController from "./prescription.controller";
import { protect, authorize } from "../auth/auth.middleware";
import { Role } from "@prisma/client";

const router = Router();

router.use(protect);

router.post(
  "/",
  authorize(Role.ADMIN, Role.DENTIST),
  prescriptionController.addPrescription,
);
router.get(
  "/treatment/:treatmentId",
  authorize(Role.ADMIN, Role.DENTIST, Role.RECEPTIONIST),
  prescriptionController.getPrescriptionsByTreatment,
);

export default router;
