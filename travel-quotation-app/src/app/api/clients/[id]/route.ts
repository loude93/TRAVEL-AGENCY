import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const client = await prisma.client.update({ where: { id: Number(params.id) }, data: body });
  return NextResponse.json(client);
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  await prisma.client.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ success: true });
}
