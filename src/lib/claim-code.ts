import { createHmac, timingSafeEqual } from 'node:crypto';
import { requireEnv } from './env';

/**
 * Kode aktivasi untuk anggota hasil impor (belum punya password).
 * Diturunkan dari SESSION_SECRET + ID anggota, jadi tidak perlu disimpan.
 * Hanya admin yang melihatnya (halaman detail anggota).
 */
export function claimCode(memberId: string): string {
  return createHmac('sha256', requireEnv('SESSION_SECRET')).update(`claim:${memberId}`).digest('hex').slice(0, 8).toUpperCase();
}

export function claimCodeMatches(memberId: string, input: unknown): boolean {
  if (typeof input !== 'string') return false;
  const a = Buffer.from(input.replace(/[\s-]/g, '').toUpperCase());
  const b = Buffer.from(claimCode(memberId));
  return a.length === b.length && timingSafeEqual(a, b);
}
