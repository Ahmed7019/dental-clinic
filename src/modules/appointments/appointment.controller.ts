import { Request, Response, NextFunction } from "express";
import { AppointmentService } from "./appointment.service";
import { asyncHandler } from "../../core/asyncHandler";
import { ApiResponse } from "../../core/ApiResponse";

const appointmentService = new AppointmentService();

export const createAppointment = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const appointment = await appointmentService.createAppointment(req.body);
    res
      .status(201)
      .json(
        new ApiResponse(201, appointment, "Appointment scheduled successfully"),
      );
  },
);

export const getAppointments = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const filters = {
      startDate: req.query.startDate as string,
      endDate: req.query.endDate as string,
      dentistId: req.query.dentistId as string,
      patientId: req.query.patientId as string,
    };
    const appointments = await appointmentService.getAppointments(filters);
    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          appointments,
          "Appointments retrieved successfully",
        ),
      );
  },
);

export const updateStatus = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { status } = req.body;
    const id = req.params.id as string;
    const appointment = await appointmentService.updateStatus(id, status);
    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          appointment,
          "Appointment status updated successfully",
        ),
      );
  },
);
