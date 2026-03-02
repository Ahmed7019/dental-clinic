"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TreatmentService = void 0;
const client_1 = require("@prisma/client");
const ApiError_1 = require("../../core/ApiError");
const prisma = new client_1.PrismaClient();
class TreatmentService {
    addTreatment(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const { appointmentId, patientId, description, diagnosis, procedureType, cost, notes, } = data;
            // Verify appointment exists
            const appointment = yield prisma.appointment.findUnique({
                where: { id: appointmentId },
            });
            if (!appointment) {
                throw new ApiError_1.ApiError(404, "Appointment not found");
            }
            return yield prisma.treatment.create({
                data: {
                    appointmentId,
                    patientId,
                    description,
                    diagnosis,
                    procedureType,
                    cost,
                    notes,
                },
            });
        });
    }
    getTreatmentsByPatient(patientId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield prisma.treatment.findMany({
                where: { patientId },
                orderBy: { createdAt: "desc" },
                include: {
                    prescriptions: true,
                },
            });
        });
    }
    getTreatmentById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const treatment = yield prisma.treatment.findUnique({
                where: { id },
                include: { prescriptions: true },
            });
            if (!treatment) {
                throw new ApiError_1.ApiError(404, "Treatment not found");
            }
            return treatment;
        });
    }
}
exports.TreatmentService = TreatmentService;
