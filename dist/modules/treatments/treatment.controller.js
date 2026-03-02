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
exports.getTreatmentById = exports.getTreatmentsByPatient = exports.addTreatment = void 0;
const treatment_service_1 = require("./treatment.service");
const asyncHandler_1 = require("../../core/asyncHandler");
const ApiResponse_1 = require("../../core/ApiResponse");
const treatmentService = new treatment_service_1.TreatmentService();
exports.addTreatment = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const treatment = yield treatmentService.addTreatment(req.body);
    res
        .status(201)
        .json(new ApiResponse_1.ApiResponse(201, treatment, "Treatment added successfully"));
}));
exports.getTreatmentsByPatient = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const patientId = req.params.patientId;
    const treatments = yield treatmentService.getTreatmentsByPatient(patientId);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, treatments, "Treatments retrieved successfully"));
}));
exports.getTreatmentById = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const treatment = yield treatmentService.getTreatmentById(id);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, treatment, "Treatment retrieved successfully"));
}));
