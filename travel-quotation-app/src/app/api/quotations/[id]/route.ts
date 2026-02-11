import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { computeQuotationTotals } from '@/lib/vat';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const quotationId = Number(params.id);

  if (Array.isArray(body.items) && body.items.length > 0) {
    const totals = computeQuotationTotals(body.items);
    await prisma.quotationItem.deleteMany({ where: { quotationId } });

    const quotation = await prisma.quotation.update({
      where: { id: quotationId },
      data: {
        status: body.status,
        totalAmount: totals.totalAmount,
        margin: totals.margin,
        vatAmount: totals.vatAmount,
        items: {
          create: body.items.map((item: any) => ({
            ...item,
            subtotal: Number(item.unitPrice) * Number(item.quantity),
          })),
        },
      },
      include: { items: true },
    });

    return NextResponse.json(quotation);
  }

  const quotation = await prisma.quotation.update({
    where: { id: quotationId },
    data: body,
  });
  return NextResponse.json(quotation);
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  await prisma.quotation.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ success: true });
}
