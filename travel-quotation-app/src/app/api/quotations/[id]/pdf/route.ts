import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { quotationPdfBuffer } from '@/lib/pdf';

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const quotation = await prisma.quotation.findUnique({
    where: { id: Number(params.id) },
    include: { client: true },
  });

  if (!quotation) {
    return NextResponse.json({ message: 'Quotation not found' }, { status: 404 });
  }

  const pdf = quotationPdfBuffer({
    quotationId: quotation.id,
    clientName: quotation.client.name,
    status: quotation.status,
    totalAmount: Number(quotation.totalAmount),
    margin: Number(quotation.margin),
    vatAmount: Number(quotation.vatAmount),
  });

  return new NextResponse(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=quotation-${quotation.id}.pdf`,
    },
  });
}
