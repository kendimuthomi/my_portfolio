import { db } from '../server/db.mjs';
import { createApp } from '../server/app.mjs';

if (!process.env.PUBLIC_ORIGIN?.startsWith('https://')) {
  throw new Error('Set PUBLIC_ORIGIN to the HTTPS origin of this deployment.');
}

export default createApp(db, {
  origin: process.env.PUBLIC_ORIGIN,
  assistant: process.env.ENABLE_ASSISTANT === 'true',
});
