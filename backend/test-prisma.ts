import { PrismaClient } from '@prisma/client';

async function main() {
  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    console.log('Prisma connected successfully');
  } catch (e) {
    console.error('Prisma connection error:', e);
  } finally {
    await prisma.$disconnect();
  }
}
main();
