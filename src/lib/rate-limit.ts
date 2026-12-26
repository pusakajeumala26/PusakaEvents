import { createHash, randomInt } from 'node:crypto';
import { db } from './db';
import { HttpError } from './http';

/**
 * Pembatas laju di database, berlaku untuk semua instance serverless.
 * Key di-hash supaya nomor HP dan IP tidak tersimpan apa adanya.
 */
export async function rateLimit(key: string, limit: number, windowMs: number): Promise<void> {
  const hashed = createHash('sha256').update(key).digest('hex');
  const resetAt = new Date(Date.now() + windowMs);
  const [row] = await db.$queryRaw<{ count: number; resetAt: Date }[]>`
    INSERT INTO "RateLimit" ("key", "count", "resetAt") VALUES (${hashed}, 1, ${resetAt})
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "RateLimit"."resetAt" <= (now() AT TIME ZONE 'utc') THEN 1 ELSE "RateLimit"."count" + 1 END,
      "resetAt" = CASE WHEN "RateLimit"."resetAt" <= (now() AT TIME ZONE 'utc') THEN EXCLUDED."resetAt" ELSE "RateLimit"."resetAt" END
    RETURNING "count", "resetAt"`;

  if (randomInt(50) === 0) await db.rateLimit.deleteMany({ where: { resetAt: { lt: new Date() } } });

  if (row && row.count > limit) {
    const remainingMs = Math.max(0, row.resetAt.getTime() - Date.now());
    throw new HttpError(429, `Terlalu banyak percobaan. Coba lagi sekitar ${Math.max(1, Math.ceil(remainingMs / 60000))} menit lagi.`, 'RATE_LIMITED', Math.max(1, Math.ceil(remainingMs / 1000)));
  }
}
