// Reservas de la wishlist (ADMIN_KEY o código liberan)
import { redis, redisConfigured, clean, rateLimit, sendJson } from './_redis.js';

const HASH = 'wishlist:reservas';

export default async function handler(req, res) {
  if (!redisConfigured) return sendJson(res, 503, { error: 'not_configured' });
  try {
    if (req.method === 'GET') {
      const all = (await redis(['HGETALL', HASH])) || [];
      const reserved = [];
      for (let i = 0; i < all.length; i += 2) reserved.push(all[i]);
      return sendJson(res, 200, { reserved });
    }
    if (req.method === 'POST') {
      const { itemId, name, website } = req.body || {};
      if (website) return sendJson(res, 200, { ok: true });
      const id = clean(itemId, 80);
      const cleanName = clean(name, 60);
      if (!id || !cleanName) return sendJson(res, 400, { error: 'missing_fields' });
      if (!(await rateLimit(req, 'reserve', 10, 3600)))
        return sendJson(res, 429, { error: 'rate_limited' });
      const code = Math.random().toString(36).slice(2, 8).toUpperCase();
      const value = JSON.stringify({ name: cleanName, code, at: new Date().toISOString() });
      // HSETNX es atómico: solo el primero logra reservar.
      const created = await redis(['HSETNX', HASH, id, value]);
      if (!created) return sendJson(res, 409, { error: 'already_reserved' });
      return sendJson(res, 201, { ok: true, code });
    }
    if (req.method === 'DELETE') {
      const { itemId, code } = req.body || {};
      const id = clean(itemId, 80);
      const raw = await redis(['HGET', HASH, id]);
      if (!raw) return sendJson(res, 404, { error: 'not_reserved' });
      const isAdmin =
        process.env.ADMIN_KEY && req.headers['x-admin-key'] === process.env.ADMIN_KEY;
      if (!isAdmin && JSON.parse(raw).code !== clean(code, 20).toUpperCase())
        return sendJson(res, 401, { error: 'bad_code' });
      await redis(['HDEL', HASH, id]);
      return sendJson(res, 200, { ok: true });
    }
    return sendJson(res, 405, { error: 'method_not_allowed' });
  } catch {
    return sendJson(res, 500, { error: 'server_error' });
  }
}
