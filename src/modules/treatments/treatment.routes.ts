import { Router } from "express";
import * as treatmentController from "./treatment.controller";
import { protect, authorize } from "../auth/auth.middleware";
import { Role } from "@prisma/client";

const router = Router();

router.use(protect);

router.post(
  "/",
  authorize(Role.ADMIN, Role.DENTIST),
  treatmentController.addTreatment,
);
router.get(
  "/:id",
  authorize(Role.ADMIN, Role.DENTIST, Role.RECEPTIONIST),
  treatmentController.getTreatmentById,
);
router.get(
  "/patient/:patientId",
  authorize(Role.ADMIN, Role.DENTIST, Role.RECEPTIONIST),
  treatmentController.getTreatmentsByPatient,
);

export default router;
