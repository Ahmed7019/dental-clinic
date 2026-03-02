import { Router } from "express";
import * as reportingController from "./reporting.controller";
import { protect, authorize } from "../auth/auth.middleware";
import { Role } from "@prisma/client";

const router = Router();

router.use(protect);
router.use(authorize(Role.ADMIN)); // Only Admin can view reports

router.get("/income/daily", reportingController.getDailyIncome);
router.get("/income/monthly", reportingController.getMonthlyIncome);
router.get("/outstanding", reportingController.getTotalOutstanding);
router.get("/procedures/top", reportingController.getTopProcedures);

export default router;
