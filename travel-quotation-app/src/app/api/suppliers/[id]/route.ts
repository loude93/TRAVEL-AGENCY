import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const supplier = await prisma.supplier.update({ where: { id: Number(params.id) }, data: body });
  return NextResponse.json(supplier);
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  await prisma.supplier.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ success: true });
}
