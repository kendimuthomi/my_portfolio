import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt);
const options = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const hash = await derive(password, salt, 64, options);
  return salt + ':' + hash.toString('hex');
}

export async function verifyPassword(password, stored) {
  const [salt, hash] = (stored || '0'.repeat(32) + ':' + '0'.repeat(128)).split(':');
  const key = await derive(password, salt, 64, options);
  const expected = Buffer.from(hash || '', 'hex');
  return expected.length === key.length && timingSafeEqual(key, expected) && Boolean(stored);
}

export const newToken = () => randomBytes(32).toString('base64url');
export const digest = token => createHash('sha256').update(token).digest('hex');
export const cookieName = 'kendi_session';
export const cookieOptions = {
  httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/api',
};
export function sessionToken(req) {
  return req.headers.cookie?.match(/(?:^|;\s*)kendi_session=([A-Za-z0-9_-]{43})(?:;|$)/)?.[1];
}
