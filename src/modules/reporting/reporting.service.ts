import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class ReportingService {
  async getDailyIncome(date: string): Promise<number> {
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const result = await prisma.payment.aggregate({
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
  }

  async getMonthlyIncome(year: number, month: number): Promise<number> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59, 999);

    const result = await prisma.payment.aggregate({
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
  }

  async getTotalOutstandingBalance(): Promise<number> {
    const result = await prisma.invoice.aggregate({
      _sum: {
        outstandingBalance: true,
      },
    });

    return Number(result._sum.outstandingBalance) || 0;
  }

  async getMostCommonProcedures(): Promise<any[]> {
    const result = await prisma.treatment.groupBy({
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
  }
}
