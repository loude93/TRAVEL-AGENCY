import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('admin123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@travel.local' },
    update: {},
    create: { name: 'Admin', email: 'admin@travel.local', password, role: Role.ADMIN },
  });

  await prisma.client.createMany({
    data: [
      { name: 'John Doe', email: 'john@example.com', phone: '+212600000001', address: 'Casablanca' },
      { name: 'Jane Smith', email: 'jane@example.com', phone: '+212600000002', address: 'Rabat' },
    ],
    skipDuplicates: true,
  });

  await prisma.supplier.createMany({
    data: [
      { name: 'Atlas Flights', serviceType: 'Flight', contactInfo: 'ops@atlasflights.ma', price: 1200 },
      { name: 'Marrakech Riads', serviceType: 'Hotel', contactInfo: 'sales@riads.ma', price: 800 },
    ],
    skipDuplicates: true,
  });
}

main().finally(async () => prisma.$disconnect());
