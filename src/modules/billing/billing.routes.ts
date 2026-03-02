import { Router } from "express";
import * as billingController from "./billing.controller";
import { protect, authorize } from "../auth/auth.middleware";
import { Role } from "@prisma/client";

const router = Router();

router.use(protect);

router.post(
  "/invoice",
  authorize(Role.ADMIN, Role.RECEPTIONIST),
  billingController.generateInvoice,
);
router.post(
  "/invoice/:invoiceId/payment",
  authorize(Role.ADMIN, Role.RECEPTIONIST),
  billingController.processPayment,
);
router.get(
  "/invoice/pending",
  authorize(Role.ADMIN, Role.RECEPTIONIST),
  billingController.getPendingInvoices,
);
router.get(
  "/invoice/:id",
  authorize(Role.ADMIN, Role.RECEPTIONIST),
  billingController.getInvoiceById,
);

export default router;
