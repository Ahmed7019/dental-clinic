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
exports.BillingService = void 0;
const client_1 = require("@prisma/client");
const ApiError_1 = require("../../core/ApiError");
const prisma = new client_1.PrismaClient();
class BillingService {
    generateInvoice(appointmentId) {
        return __awaiter(this, void 0, void 0, function* () {
            const appointment = yield prisma.appointment.findUnique({
                where: { id: appointmentId },
                include: {
                    treatments: true,
                    invoice: true,
                },
            });
            if (!appointment) {
                throw new ApiError_1.ApiError(404, "Appointment not found");
            }
            if (appointment.invoice) {
                throw new ApiError_1.ApiError(400, "Invoice already exists for this appointment");
            }
            const totalAmount = appointment.treatments.reduce((sum, treatment) => {
                return sum + Number(treatment.cost);
            }, 0);
            return yield prisma.invoice.create({
                data: {
                    appointmentId,
                    patientId: appointment.patientId,
                    totalAmount,
                    outstandingBalance: totalAmount,
                },
            });
        });
    }
    processPayment(invoiceId, amount, method) {
        return __awaiter(this, void 0, void 0, function* () {
            if (amount <= 0) {
                throw new ApiError_1.ApiError(400, "Payment amount must be positive");
            }
            return yield prisma.$transaction((tx) => __awaiter(this, void 0, void 0, function* () {
                const invoice = yield tx.invoice.findUnique({ where: { id: invoiceId } });
                if (!invoice) {
                    throw new ApiError_1.ApiError(404, "Invoice not found");
                }
                const newBalance = Number(invoice.outstandingBalance) - amount;
                if (newBalance < 0) {
                    throw new ApiError_1.ApiError(400, "Payment amount exceeds outstanding balance");
                }
                yield tx.invoice.update({
                    where: { id: invoiceId },
                    data: { outstandingBalance: newBalance },
                });
                return yield tx.payment.create({
                    data: {
                        invoiceId,
                        amount,
                        method,
                    },
                });
            }));
        });
    }
    getInvoiceById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const invoice = yield prisma.invoice.findUnique({
                where: { id },
                include: {
                    payments: true,
                    appointment: { include: { treatments: true } },
                },
            });
            if (!invoice) {
                throw new ApiError_1.ApiError(404, "Invoice not found");
            }
            return invoice;
        });
    }
    getPendingInvoices() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield prisma.invoice.findMany({
                where: {
                    outstandingBalance: { gt: 0 },
                },
                include: {
                    patient: { select: { firstName: true, lastName: true } },
                },
            });
        });
    }
}
exports.BillingService = BillingService;
