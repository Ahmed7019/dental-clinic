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
exports.PatientService = void 0;
const client_1 = require("@prisma/client");
const ApiError_1 = require("../../core/ApiError");
const prisma = new client_1.PrismaClient();
class PatientService {
    createPatient(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield prisma.patient.create({
                data,
            });
        });
    }
    getPatientById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const patient = yield prisma.patient.findUnique({
                where: { id },
                include: {
                    appointments: {
                        orderBy: { dateTime: "desc" },
                        take: 5,
                    },
                    treatments: {
                        orderBy: { createdAt: "desc" },
                        take: 5,
                    },
                },
            });
            if (!patient) {
                throw new ApiError_1.ApiError(404, "Patient not found");
            }
            if (patient.isDeleted) {
                throw new ApiError_1.ApiError(404, "Patient not found (deleted)");
            }
            return patient;
        });
    }
    updatePatient(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const patient = yield prisma.patient.findUnique({ where: { id } });
            if (!patient || patient.isDeleted) {
                throw new ApiError_1.ApiError(404, "Patient not found");
            }
            return yield prisma.patient.update({
                where: { id },
                data,
            });
        });
    }
    deletePatient(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const patient = yield prisma.patient.findUnique({ where: { id } });
            if (!patient || patient.isDeleted) {
                throw new ApiError_1.ApiError(404, "Patient not found");
            }
            // Soft delete
            return yield prisma.patient.update({
                where: { id },
                data: { isDeleted: true },
            });
        });
    }
    getAllPatients() {
        return __awaiter(this, arguments, void 0, function* (page = 1, limit = 10, search = "") {
            const skip = (page - 1) * limit;
            const where = {
                isDeleted: false,
            };
            if (search) {
                where.OR = [
                    { firstName: { contains: search, mode: "insensitive" } },
                    { lastName: { contains: search, mode: "insensitive" } },
                    { email: { contains: search, mode: "insensitive" } },
                    { phone: { contains: search, mode: "insensitive" } },
                ];
            }
            const [patients, total] = yield Promise.all([
                prisma.patient.findMany({
                    where,
                    skip,
                    take: limit,
                    orderBy: { createdAt: "desc" },
                }),
                prisma.patient.count({ where }),
            ]);
            return { patients, total };
        });
    }
}
exports.PatientService = PatientService;
