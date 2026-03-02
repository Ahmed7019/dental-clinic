import { Router } from "express";
import * as patientController from "./patient.controller";
import { protect, authorize } from "../auth/auth.middleware";
import { Role } from "@prisma/client";

const router = Router();

// Protect all routes
router.use(protect);

router.post(
  "/",
  authorize(Role.ADMIN, Role.RECEPTIONIST),
  patientController.createPatient,
);
router.get(
  "/",
  authorize(Role.ADMIN, Role.DENTIST, Role.RECEPTIONIST),
  patientController.getAllPatients,
);
router.get(
  "/:id",
  authorize(Role.ADMIN, Role.DENTIST, Role.RECEPTIONIST),
  patientController.getPatientById,
);
router.put(
  "/:id",
  authorize(Role.ADMIN, Role.RECEPTIONIST),
  patientController.updatePatient,
);
router.delete("/:id", authorize(Role.ADMIN), patientController.deletePatient);

export default router;
