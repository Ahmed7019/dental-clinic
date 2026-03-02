import { PrismaClient, Invoice, Payment, PaymentMethod } from "@prisma/client";
import { ApiError } from "../../core/ApiError";

const prisma = new PrismaClient();

export class BillingService {
  async generateInvoice(appointmentId: string): Promise<Invoice> {
    const appointment = await prisma.appointment.findUnique({
      where: { id: appointmentId },
      include: {
        treatments: true,
        invoice: true,
      },
    });

    if (!appointment) {
      throw new ApiError(404, "Appointment not found");
    }

    if (appointment.invoice) {
      throw new ApiError(400, "Invoice already exists for this appointment");
    }

    const totalAmount = appointment.treatments.reduce((sum, treatment) => {
      return sum + Number(treatment.cost);
    }, 0);

    return await prisma.invoice.create({
      data: {
        appointmentId,
        patientId: appointment.patientId,
        totalAmount,
        outstandingBalance: totalAmount,
      },
    });
  }

  async processPayment(
    invoiceId: string,
    amount: number,
    method: PaymentMethod,
  ): Promise<Payment> {
    if (amount <= 0) {
      throw new ApiError(400, "Payment amount must be positive");
    }

    return await prisma.$transaction(async (tx) => {
      const invoice = await tx.invoice.findUnique({ where: { id: invoiceId } });
      if (!invoice) {
        throw new ApiError(404, "Invoice not found");
      }

      const newBalance = Number(invoice.outstandingBalance) - amount;
      if (newBalance < 0) {
        throw new ApiError(400, "Payment amount exceeds outstanding balance");
      }

      await tx.invoice.update({
        where: { id: invoiceId },
        data: { outstandingBalance: newBalance },
      });

      return await tx.payment.create({
        data: {
          invoiceId,
          amount,
          method,
        },
      });
    });
  }

  async getInvoiceById(id: string): Promise<Invoice> {
    const invoice = await prisma.invoice.findUnique({
      where: { id },
      include: {
        payments: true,
        appointment: { include: { treatments: true } },
      },
    });

    if (!invoice) {
      throw new ApiError(404, "Invoice not found");
    }
    return invoice;
  }

  async getPendingInvoices(): Promise<Invoice[]> {
    return await prisma.invoice.findMany({
      where: {
        outstandingBalance: { gt: 0 },
      },
      include: {
        patient: { select: { firstName: true, lastName: true } },
      },
    });
  }
}
