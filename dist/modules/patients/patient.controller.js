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
exports.getAllPatients = exports.deletePatient = exports.updatePatient = exports.getPatientById = exports.createPatient = void 0;
const patient_service_1 = require("./patient.service");
const asyncHandler_1 = require("../../core/asyncHandler");
const ApiResponse_1 = require("../../core/ApiResponse");
const patientService = new patient_service_1.PatientService();
exports.createPatient = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const patient = yield patientService.createPatient(req.body);
    res
        .status(201)
        .json(new ApiResponse_1.ApiResponse(201, patient, "Patient created successfully"));
}));
exports.getPatientById = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const patient = yield patientService.getPatientById(id);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, patient, "Patient retrieved successfully"));
}));
exports.updatePatient = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const patient = yield patientService.updatePatient(id, req.body);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, patient, "Patient updated successfully"));
}));
exports.deletePatient = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    yield patientService.deletePatient(id);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, null, "Patient deleted successfully"));
}));
exports.getAllPatients = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const result = yield patientService.getAllPatients(page, limit, search);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, result, "Patients retrieved successfully"));
}));
