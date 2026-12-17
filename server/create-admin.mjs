import { db } from './db.mjs';
import { hashPassword } from './security.mjs';
import { z } from 'zod';

try {
  const email = z.email().parse(process.env.ADMIN_EMAIL?.trim().toLowerCase());
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 14 || password.length > 128) {
    throw new Error('Set ADMIN_PASSWORD to 14–128 characters.');
  }
  const passwordHash = await hashPassword(password);
  await db.$transaction(async tx => {
    const admin = await tx.admin.upsert({where:{email}, create:{email,passwordHash}, update:{passwordHash}});
    await tx.session.deleteMany({where:{adminId:admin.id}});
  });
  console.log('Administrator credentials saved. Existing sessions revoked.');
} catch (error) {
  console.error(error instanceof z.ZodError ? 'Set ADMIN_EMAIL to a valid address.' : error.message);
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
