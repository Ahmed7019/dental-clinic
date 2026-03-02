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
exports.AppointmentService = void 0;
const client_1 = require("@prisma/client");
const ApiError_1 = require("../../core/ApiError");
const prisma = new client_1.PrismaClient();
class AppointmentService {
    createAppointment(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const { dentistId, patientId, dateTime, notes } = data;
            const appointmentDate = new Date(dateTime);
            // Check availability (assume 30 min slots for simplicity, or check strict overlap)
            // Here we check if the dentist has an appointment within 30 mins of the requested time
            const existingAppointment = yield prisma.appointment.findFirst({
                where: {
                    dentistId,
                    dateTime: {
                        gte: new Date(appointmentDate.getTime() - 29 * 60000), // 29 mins before
                        lte: new Date(appointmentDate.getTime() + 29 * 60000), // 29 mins after
                    },
                    status: {
                        not: client_1.AppointmentStatus.CANCELLED,
                    },
                },
            });
            if (existingAppointment) {
                throw new ApiError_1.ApiError(400, "Dentist is not available at this time");
            }
            // Check if patient exists
            const patient = yield prisma.patient.findUnique({
                where: { id: patientId },
            });
            if (!patient || patient.isDeleted) {
                throw new ApiError_1.ApiError(404, "Patient not found");
            }
            return yield prisma.appointment.create({
                data: {
                    dentistId,
                    patientId,
                    dateTime: appointmentDate,
                    notes,
                    status: client_1.AppointmentStatus.SCHEDULED,
                },
                include: {
                    dentist: { select: { id: true, name: true, email: true } },
                    patient: { select: { id: true, firstName: true, lastName: true } },
                },
            });
        });
    }
    getAppointments(filters) {
        return __awaiter(this, void 0, void 0, function* () {
            const { startDate, endDate, dentistId, patientId } = filters;
            const where = {};
            if (startDate && endDate) {
                where.dateTime = {
                    gte: new Date(startDate),
                    lte: new Date(endDate),
                };
            }
            if (dentistId)
                where.dentistId = dentistId;
            if (patientId)
                where.patientId = patientId;
            return yield prisma.appointment.findMany({
                where,
                orderBy: { dateTime: "asc" },
                include: {
                    dentist: { select: { id: true, name: true } },
                    patient: { select: { id: true, firstName: true, lastName: true } },
                },
            });
        });
    }
    updateStatus(id, status) {
        return __awaiter(this, void 0, void 0, function* () {
            const appointment = yield prisma.appointment.findUnique({ where: { id } });
            if (!appointment) {
                throw new ApiError_1.ApiError(404, "Appointment not found");
            }
            return yield prisma.appointment.update({
                where: { id },
                data: { status },
            });
        });
    }
}
exports.AppointmentService = AppointmentService;
