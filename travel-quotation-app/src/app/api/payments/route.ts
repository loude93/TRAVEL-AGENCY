import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { notifyAdmins } from '@/lib/notifications';

const schema = z.object({
  bookingId: z.coerce.number().int().positive(),
  amount: z.coerce.number().positive(),
  method: z.string().min(2),
  type: z.enum(['CLIENT', 'SUPPLIER']),
});

export async function GET() {
  const payments = await prisma.payment.findMany({ orderBy: { id: 'desc' } });
  return NextResponse.json(payments);
}

export async function POST(request: Request) {
  const body = schema.parse(await request.json());

  const payment = await prisma.payment.create({ data: body });

  const booking = await prisma.booking.findUnique({
    where: { id: body.bookingId },
    include: { quotation: true, payments: true },
  });

  if (!booking) return NextResponse.json({ message: 'Booking not found' }, { status: 404 });

  const totalPaid = booking.payments.reduce((acc, row) => acc + Number(row.amount), 0) + body.amount;
  const quotationTotal = Number(booking.quotation.totalAmount) + Number(booking.quotation.vatAmount);
  const paymentStatus = totalPaid >= quotationTotal ? 'FULL' : totalPaid > 0 ? 'PARTIAL' : 'UNPAID';

  await prisma.booking.update({ where: { id: booking.id }, data: { paymentStatus } });

  if (body.type === 'CLIENT') {
    await prisma.accounting.createMany({
      data: [
        {
          transactionType: 'INCOME',
          amount: body.amount,
          description: `Client payment for booking #${booking.id}`,
          relatedId: payment.id,
        },
        {
          transactionType: 'INCOME',
          amount: Number(booking.quotation.vatAmount),
          description: `VAT liability for booking #${booking.id}`,
          relatedId: payment.id,
        },
      ],
    });
  }

  if (body.type === 'SUPPLIER') {
    await prisma.accounting.create({
      data: {
        transactionType: 'EXPENSE',
        amount: body.amount,
        description: `Supplier payment for booking #${booking.id}`,
        relatedId: payment.id,
      },
    });
  }

  if (paymentStatus === 'FULL') {
    await notifyAdmins(`Booking #${booking.id} is fully paid.`, 'PAYMENT');
  }

  return NextResponse.json({ payment, paymentStatus });
}
