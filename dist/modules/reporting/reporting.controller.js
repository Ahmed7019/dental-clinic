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
exports.getTopProcedures = exports.getTotalOutstanding = exports.getMonthlyIncome = exports.getDailyIncome = void 0;
const reporting_service_1 = require("./reporting.service");
const asyncHandler_1 = require("../../core/asyncHandler");
const ApiResponse_1 = require("../../core/ApiResponse");
const reportingService = new reporting_service_1.ReportingService();
exports.getDailyIncome = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const date = req.query.date || new Date().toISOString();
    const income = yield reportingService.getDailyIncome(date);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, { date, income }, "Daily income retrieved successfully"));
}));
exports.getMonthlyIncome = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const month = parseInt(req.query.month) || new Date().getMonth() + 1;
    const income = yield reportingService.getMonthlyIncome(year, month);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, { year, month, income }, "Monthly income retrieved successfully"));
}));
exports.getTotalOutstanding = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const total = yield reportingService.getTotalOutstandingBalance();
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, { total }, "Total outstanding balance retrieved successfully"));
}));
exports.getTopProcedures = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const procedures = yield reportingService.getMostCommonProcedures();
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, procedures, "Top procedures retrieved successfully"));
}));
