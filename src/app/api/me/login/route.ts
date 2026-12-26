import { claimCodeMatches } from '@/lib/claim-code';
import { comparePassword, createMemberSession, hashPassword } from '@/lib/auth';
import { db } from '@/lib/db';
import { assertSameOrigin, clientIp, HttpError, json, readJson, route } from '@/lib/http';
import { rateLimit } from '@/lib/rate-limit';
import { countryField, memberPassword, phoneField } from '@/lib/validation';

export const runtime = 'nodejs';

const BAD = 'Nomor atau password salah. Coba lagi.';

/**
 * Anggota membuka datanya dengan nomor HP + password.
 * Anggota hasil impor admin belum punya password: balasan { needsPassword: true } meminta klien
 * mengirim ulang dengan claimCode (diberikan admin) dan newPassword untuk membuatnya.
 */
export const POST = route(async (req: Request) => {
  assertSameOrigin(req);
  const body = await readJson<{ countryCode?: unknown; phone?: unknown; password?: unknown; newPassword?: unknown; claimCode?: unknown }>(req);
  const countryCode = countryField.parse(body.countryCode);
  const phone = phoneField.parse(typeof body.phone === 'string' ? body.phone : '');
  await rateLimit(`mlogin:${clientIp(req)}`, 20, 10 * 60_000);
  await rateLimit(`mlogin:${countryCode}${phone}`, 8, 10 * 60_000);

  const member = await db.member.findUnique({ where: { countryCode_phone: { countryCode, phone } } });
  if (!member) throw new HttpError(401, BAD);

  if (!member.passwordHash) {
    if (typeof body.newPassword !== 'string') return json({ needsPassword: true });
    if (!claimCodeMatches(member.id, body.claimCode)) throw new HttpError(401, 'Kode aktivasi salah. Minta kode ke admin.');
    const pw = memberPassword.parse(body.newPassword);
    await db.member.update({ where: { id: member.id }, data: { passwordHash: await hashPassword(pw) } });
    await createMemberSession(member.id);
    return json({ ok: true });
  }

  const password = typeof body.password === 'string' ? body.password : '';
  if (!password || !(await comparePassword(password, member.passwordHash))) throw new HttpError(401, BAD);
  await createMemberSession(member.id);
  return json({ ok: true });
});
