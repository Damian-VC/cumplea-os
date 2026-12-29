// Confirmaciones de asistencia (ADMIN_KEY protege el borrado)
import { redis, redisConfigured, clean, rateLimit, sendJson } from './_redis.js';

const KEY = 'rsvp:vanessa';

export default async function handler(req, res) {
  if (!redisConfigured) return sendJson(res, 503, { error: 'not_configured' });
  try {
    if (req.method === 'GET') {
      const items = await redis(['LRANGE', KEY, 0, -1]);
      const list = (items || []).map((raw) => {
        const { name, plusOne, plusOneName } = JSON.parse(raw);
        return { name, plusOne: Boolean(plusOne), plusOneName: plusOneName || '' };
      });
      return sendJson(res, 200, { list, adminConfigured: Boolean(process.env.ADMIN_KEY) });
    }
    if (req.method === 'POST') {
      const { name, plusOne, plusOneName, extra, website } = req.body || {};
      if (website) return sendJson(res, 200, { ok: true }); // trampa para bots
      const cleanName = clean(name, 60);
      if (!cleanName) return sendJson(res, 400, { error: 'name_required' });
      if (!(await rateLimit(req, 'rsvp', 5, 3600)))
        return sendJson(res, 429, { error: 'rate_limited' });
      const items = (await redis(['LRANGE', KEY, 0, -1])) || [];
      const exists = items.some(
        (raw) => JSON.parse(raw).name.toLowerCase() === cleanName.toLowerCase(),
      );
      if (exists) return sendJson(res, 409, { error: 'already_confirmed' });
      const entry = {
        name: cleanName,
        plusOne: Boolean(plusOne),
        plusOneName: plusOne ? clean(plusOneName, 60) : '',
        extra: clean(extra, 200),
        at: new Date().toISOString(),
      };
      await redis(['RPUSH', KEY, JSON.stringify(entry)]);
      return sendJson(res, 201, { ok: true });
    }
    if (req.method === 'DELETE') {
      if (!process.env.ADMIN_KEY || req.headers['x-admin-key'] !== process.env.ADMIN_KEY)
        return sendJson(res, 401, { error: 'unauthorized' });
      const target = clean(req.body?.name, 60).toLowerCase();
      const items = (await redis(['LRANGE', KEY, 0, -1])) || [];
      const found = items.find((raw) => JSON.parse(raw).name.toLowerCase() === target);
      if (found) await redis(['LREM', KEY, 1, found]);
      return sendJson(res, 200, { ok: true });
    }
    return sendJson(res, 405, { error: 'method_not_allowed' });
  } catch {
    return sendJson(res, 500, { error: 'server_error' });
  }
}
