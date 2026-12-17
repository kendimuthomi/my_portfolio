import { db } from './db.mjs';
import { fallbackProfile, initialEntries } from './content.mjs';

try {
  await db.$transaction([
    db.profile.upsert({ where: { id: 1 }, create: { id: 1, data: fallbackProfile }, update: {} }),
    ...initialEntries.map(entry => db.entry.upsert({
      where: { kind_slug: {kind: entry.kind, slug: entry.slug} }, create: entry, update: {},
    })),
  ]);
  console.log('Portfolio content initialized.');
} finally {
  await db.$disconnect();
}
