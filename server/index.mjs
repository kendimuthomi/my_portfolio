import { db } from './db.mjs';
import { createApp } from './app.mjs';

const production = process.env.NODE_ENV === 'production';
if (production && !process.env.PUBLIC_ORIGIN?.startsWith('https://')) {
  throw new Error('Set PUBLIC_ORIGIN to the HTTPS origin in production.');
}
const port = Number(process.env.PORT || 3001);
await db.$connect();
const server = createApp(db, {
  origin:process.env.PUBLIC_ORIGIN,
  serveWeb:production,
  assistant:process.env.ENABLE_ASSISTANT === 'true',
  trustProxy:process.env.TRUST_PROXY === '1' ? 1 : 0,
}).listen(port, () => console.log('Kendi.dev API listening on port ' + port));

for (const signal of ['SIGINT','SIGTERM']) {
  process.once(signal, () => server.close(async () => {
    await db.$disconnect();
    process.exit(0);
  }));
}
