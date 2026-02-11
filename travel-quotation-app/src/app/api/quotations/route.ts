import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { computeQuotationTotals } from '@/lib/vat';

const itemSchema = z.object({
  serviceType: z.string(),
  description: z.string(),
  unitPrice: z.coerce.number().nonnegative(),
  quantity: z.coerce.number().int().positive(),
  supplierCost: z.coerce.number().nonnegative(),
});

const schema = z.object({
  clientId: z.coerce.number().int().positive(),
  items: z.array(itemSchema).min(1),
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']).default('PENDING'),
});

export async function GET() {
  const quotations = await prisma.quotation.findMany({
    include: { client: true, items: true, booking: true },
    orderBy: { id: 'desc' },
  });
  return NextResponse.json(quotations);
}

export async function POST(request: Request) {
  const body = schema.parse(await request.json());
  const totals = computeQuotationTotals(body.items);

  const quotation = await prisma.quotation.create({
    data: {
      clientId: body.clientId,
      status: body.status,
      totalAmount: totals.totalAmount,
      margin: totals.margin,
      vatAmount: totals.vatAmount,
      items: {
        create: body.items.map((item) => ({
          ...item,
          subtotal: item.unitPrice * item.quantity,
        })),
      },
    },
    include: { items: true, client: true },
  });

  return NextResponse.json(quotation, { status: 201 });
}
