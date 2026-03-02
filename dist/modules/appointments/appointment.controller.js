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
exports.updateStatus = exports.getAppointments = exports.createAppointment = void 0;
const appointment_service_1 = require("./appointment.service");
const asyncHandler_1 = require("../../core/asyncHandler");
const ApiResponse_1 = require("../../core/ApiResponse");
const appointmentService = new appointment_service_1.AppointmentService();
exports.createAppointment = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const appointment = yield appointmentService.createAppointment(req.body);
    res
        .status(201)
        .json(new ApiResponse_1.ApiResponse(201, appointment, "Appointment scheduled successfully"));
}));
exports.getAppointments = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const filters = {
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        dentistId: req.query.dentistId,
        patientId: req.query.patientId,
    };
    const appointments = yield appointmentService.getAppointments(filters);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, appointments, "Appointments retrieved successfully"));
}));
exports.updateStatus = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { status } = req.body;
    const id = req.params.id;
    const appointment = yield appointmentService.updateStatus(id, status);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, appointment, "Appointment status updated successfully"));
}));
