"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const client_1 = require("@prisma/client");
exports.prisma = new client_1.PrismaClient();
const app = (0, express_1.default)();
// Middleware
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cors_1.default)());
app.use((0, helmet_1.default)());
app.use((0, morgan_1.default)("dev"));
// Basic route for testing
app.get("/", (req, res) => {
    res.json({ message: "Welcome to Dental Clinic Management System API" });
});
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
const patient_routes_1 = __importDefault(require("./modules/patients/patient.routes"));
const appointment_routes_1 = __importDefault(require("./modules/appointments/appointment.routes"));
const treatment_routes_1 = __importDefault(require("./modules/treatments/treatment.routes"));
const prescription_routes_1 = __importDefault(require("./modules/prescriptions/prescription.routes"));
const billing_routes_1 = __importDefault(require("./modules/billing/billing.routes"));
const reporting_routes_1 = __importDefault(require("./modules/reporting/reporting.routes"));
const errorMiddleware_1 = require("./middleware/errorMiddleware");
// Routes
app.use("/api/auth", auth_routes_1.default);
app.use("/api/patients", patient_routes_1.default);
app.use("/api/appointments", appointment_routes_1.default);
app.use("/api/treatments", treatment_routes_1.default);
app.use("/api/prescriptions", prescription_routes_1.default);
app.use("/api/billing", billing_routes_1.default);
app.use("/api/reports", reporting_routes_1.default);
// Error Handler
app.use(errorMiddleware_1.errorHandler);
exports.default = app;
