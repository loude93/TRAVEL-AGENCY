import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const [quotationCount, bookingCount, pendingPayments, vatAgg, revenueAgg] = await Promise.all([
    prisma.quotation.count(),
    prisma.booking.count(),
    prisma.booking.count({ where: { paymentStatus: { in: ['UNPAID', 'PARTIAL'] } } }),
    prisma.quotation.aggregate({ _sum: { vatAmount: true } }),
    prisma.accounting.aggregate({ where: { transactionType: 'INCOME' }, _sum: { amount: true } }),
  ]);

  return NextResponse.json({
    quotationCount,
    bookingCount,
    pendingPayments,
    vatLiability: Number(vatAgg._sum.vatAmount || 0),
    totalRevenue: Number(revenueAgg._sum.amount || 0),
  });
}
