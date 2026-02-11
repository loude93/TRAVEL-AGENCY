import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const [vat, incomes, expenses] = await Promise.all([
    prisma.quotation.aggregate({ _sum: { margin: true, vatAmount: true } }),
    prisma.accounting.aggregate({ where: { transactionType: 'INCOME' }, _sum: { amount: true } }),
    prisma.accounting.aggregate({ where: { transactionType: 'EXPENSE' }, _sum: { amount: true } }),
  ]);

  const payload = {
    totalMargin: Number(vat._sum.margin || 0),
    vatCollected: Number(vat._sum.vatAmount || 0),
    vatDeductible: Number(expenses._sum.amount || 0) * 0.2,
    revenue: Number(incomes._sum.amount || 0),
    expenses: Number(expenses._sum.amount || 0),
  };

  return NextResponse.json(payload);
}
