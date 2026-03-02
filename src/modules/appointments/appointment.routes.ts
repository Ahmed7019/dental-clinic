import { Router } from "express";
import * as appointmentController from "./appointment.controller";
import { protect, authorize } from "../auth/auth.middleware";
import { Role } from "@prisma/client";

const router = Router();

router.use(protect);

router.post(
  "/",
  authorize(Role.ADMIN, Role.RECEPTIONIST),
  appointmentController.createAppointment,
);
router.get(
  "/",
  authorize(Role.ADMIN, Role.DENTIST, Role.RECEPTIONIST),
  appointmentController.getAppointments,
);
router.patch(
  "/:id/status",
  authorize(Role.ADMIN, Role.DENTIST, Role.RECEPTIONIST),
  appointmentController.updateStatus,
);

export default router;
