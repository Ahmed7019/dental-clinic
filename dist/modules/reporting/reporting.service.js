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
exports.ReportingService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class ReportingService {
    getDailyIncome(date) {
        return __awaiter(this, void 0, void 0, function* () {
            const startDate = new Date(date);
            startDate.setHours(0, 0, 0, 0);
            const endDate = new Date(date);
            endDate.setHours(23, 59, 59, 999);
            const result = yield prisma.payment.aggregate({
                _sum: {
                    amount: true,
                },
                where: {
                    date: {
                        gte: startDate,
                        lte: endDate,
                    },
                },
            });
            return Number(result._sum.amount) || 0;
        });
    }
    getMonthlyIncome(year, month) {
        return __awaiter(this, void 0, void 0, function* () {
            const startDate = new Date(year, month - 1, 1);
            const endDate = new Date(year, month, 0, 23, 59, 59, 999);
            const result = yield prisma.payment.aggregate({
                _sum: {
                    amount: true,
                },
                where: {
                    date: {
                        gte: startDate,
                        lte: endDate,
                    },
                },
            });
            return Number(result._sum.amount) || 0;
        });
    }
    getTotalOutstandingBalance() {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield prisma.invoice.aggregate({
                _sum: {
                    outstandingBalance: true,
                },
            });
            return Number(result._sum.outstandingBalance) || 0;
        });
    }
    getMostCommonProcedures() {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield prisma.treatment.groupBy({
                by: ["procedureType"],
                _count: {
                    procedureType: true,
                },
                orderBy: {
                    _count: {
                        procedureType: "desc",
                    },
                },
                take: 5,
            });
            return result.map((item) => ({
                procedureType: item.procedureType,
                count: item._count.procedureType,
            }));
        });
    }
}
exports.ReportingService = ReportingService;
