import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const bookings = await prisma.booking.findMany({
    include: { quotation: { include: { client: true } }, payments: true },
    orderBy: { id: 'desc' },
  });
  return NextResponse.json(bookings);
}
