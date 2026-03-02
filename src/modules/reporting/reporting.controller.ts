import { Request, Response, NextFunction } from "express";
import { ReportingService } from "./reporting.service";
import { asyncHandler } from "../../core/asyncHandler";
import { ApiResponse } from "../../core/ApiResponse";

const reportingService = new ReportingService();

export const getDailyIncome = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const date = (req.query.date as string) || new Date().toISOString();
    const income = await reportingService.getDailyIncome(date);
    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { date, income },
          "Daily income retrieved successfully",
        ),
      );
  },
);

export const getMonthlyIncome = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const year = parseInt(req.query.year as string) || new Date().getFullYear();
    const month =
      parseInt(req.query.month as string) || new Date().getMonth() + 1;
    const income = await reportingService.getMonthlyIncome(year, month);
    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { year, month, income },
          "Monthly income retrieved successfully",
        ),
      );
  },
);

export const getTotalOutstanding = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const total = await reportingService.getTotalOutstandingBalance();
    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { total },
          "Total outstanding balance retrieved successfully",
        ),
      );
  },
);

export const getTopProcedures = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const procedures = await reportingService.getMostCommonProcedures();
    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          procedures,
          "Top procedures retrieved successfully",
        ),
      );
  },
);
