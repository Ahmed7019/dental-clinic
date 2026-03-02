import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Basic route for testing
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Dental Clinic Management System API" });
});

import authRoutes from "./modules/auth/auth.routes";
import patientRoutes from "./modules/patients/patient.routes";
import appointmentRoutes from "./modules/appointments/appointment.routes";
import treatmentRoutes from "./modules/treatments/treatment.routes";
import prescriptionRoutes from "./modules/prescriptions/prescription.routes";
import billingRoutes from "./modules/billing/billing.routes";
import reportingRoutes from "./modules/reporting/reporting.routes";
import { errorHandler } from "./middleware/errorMiddleware";

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/treatments", treatmentRoutes);
app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/billing", billingRoutes);
app.use("/api/reports", reportingRoutes);

// Error Handler
app.use(errorHandler);

export default app;
