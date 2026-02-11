import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const schema = z.object({
  name: z.string().min(2),
  serviceType: z.string().min(2),
  contactInfo: z.string().optional(),
  price: z.coerce.number().nonnegative(),
  ecuCardInfo: z.string().optional(),
});

export async function GET() {
  const suppliers = await prisma.supplier.findMany({ orderBy: { id: 'desc' } });
  return NextResponse.json(suppliers);
}

export async function POST(request: Request) {
  const body = schema.parse(await request.json());
  const supplier = await prisma.supplier.create({ data: body });
  return NextResponse.json(supplier, { status: 201 });
}
