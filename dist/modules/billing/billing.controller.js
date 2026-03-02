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
exports.getPendingInvoices = exports.getInvoiceById = exports.processPayment = exports.generateInvoice = void 0;
const billing_service_1 = require("./billing.service");
const asyncHandler_1 = require("../../core/asyncHandler");
const ApiResponse_1 = require("../../core/ApiResponse");
const billingService = new billing_service_1.BillingService();
exports.generateInvoice = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const invoice = yield billingService.generateInvoice(req.body.appointmentId);
    res
        .status(201)
        .json(new ApiResponse_1.ApiResponse(201, invoice, "Invoice generated successfully"));
}));
exports.processPayment = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { amount, method } = req.body;
    const invoiceId = req.params.invoiceId;
    const payment = yield billingService.processPayment(invoiceId, amount, method);
    res
        .status(201)
        .json(new ApiResponse_1.ApiResponse(201, payment, "Payment processed successfully"));
}));
exports.getInvoiceById = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const invoice = yield billingService.getInvoiceById(id);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, invoice, "Invoice retrieved successfully"));
}));
exports.getPendingInvoices = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const invoices = yield billingService.getPendingInvoices();
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, invoices, "Pending invoices retrieved successfully"));
}));
