import { Request, Response, NextFunction } from "express";
import { BillingService } from "./billing.service";
import { asyncHandler } from "../../core/asyncHandler";
import { ApiResponse } from "../../core/ApiResponse";

const billingService = new BillingService();

export const generateInvoice = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const invoice = await billingService.generateInvoice(
      req.body.appointmentId,
    );
    res
      .status(201)
      .json(new ApiResponse(201, invoice, "Invoice generated successfully"));
  },
);

export const processPayment = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { amount, method } = req.body;
    const invoiceId = req.params.invoiceId as string;
    const payment = await billingService.processPayment(
      invoiceId,
      amount,
      method,
    );
    res
      .status(201)
      .json(new ApiResponse(201, payment, "Payment processed successfully"));
  },
);

export const getInvoiceById = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id as string;
    const invoice = await billingService.getInvoiceById(id);
    res
      .status(200)
      .json(new ApiResponse(200, invoice, "Invoice retrieved successfully"));
  },
);

export const getPendingInvoices = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const invoices = await billingService.getPendingInvoices();
    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          invoices,
          "Pending invoices retrieved successfully",
        ),
      );
  },
);
