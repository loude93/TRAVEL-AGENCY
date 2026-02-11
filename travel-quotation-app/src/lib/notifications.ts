import { prisma } from './prisma';

export async function notifyAdmins(message: string, type: string) {
  const admins = await prisma.user.findMany({ where: { role: 'ADMIN' } });
  if (!admins.length) return;
  await prisma.notification.createMany({
    data: admins.map((admin) => ({ userId: admin.id, message, type })),
  });
}
