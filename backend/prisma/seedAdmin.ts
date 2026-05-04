// prisma/seedAdmin.ts
// Run once: npx tsx prisma/seedAdmin.ts

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@luxe.in';
  const password = 'admin123';

  const existing = await prisma.admin.findUnique({ where: { email } });

  if (existing) {
    console.log('⚠️  Admin already exists:', email);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.admin.create({
    data: { email, passwordHash },
  });

  console.log('✅ Admin created');
  console.log('   Email   :', email);
  console.log('   Password:', password);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());