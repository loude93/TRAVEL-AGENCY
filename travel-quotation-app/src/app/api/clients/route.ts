import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  address: z.string().optional(),
  ecuCardInfo: z.string().optional(),
});

export async function GET() {
  const clients = await prisma.client.findMany({ include: { quotations: true }, orderBy: { id: 'desc' } });
  return NextResponse.json(clients);
}

export async function POST(request: Request) {
  const body = schema.parse(await request.json());
  const client = await prisma.client.create({ data: { ...body, email: body.email || null } });
  return NextResponse.json(client, { status: 201 });
}
