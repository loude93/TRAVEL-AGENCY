import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { notifyAdmins } from '@/lib/notifications';

export async function POST(_request: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  const quotation = await prisma.quotation.update({
    where: { id },
    data: { status: 'APPROVED' },
    include: { booking: true },
  });

  const booking = quotation.booking ?? await prisma.booking.create({
    data: { quotationId: id, paymentStatus: 'UNPAID', status: 'CONFIRMED' },
  });

  await notifyAdmins(`Quotation #${id} approved and converted to booking #${booking.id}.`, 'BOOKING');
  return NextResponse.json({ quotation, booking });
}
