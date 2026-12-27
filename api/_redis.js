// Cliente mínimo de Upstash Redis vía REST (sin dependencias).
// Las credenciales llegan como variables de entorno desde Vercel (Upstash).
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const redisConfigured = Boolean(url && token);

export async function redis(command) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  const data = await res.json();
  return data.result;
}

export const clean = (value, max) =>
  typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, max) : '';

export function clientIp(req) {
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
}

// Límite simple por IP: `limit` acciones por ventana de `windowSec`.
export async function rateLimit(req, bucket, limit, windowSec) {
  const key = `rl:${bucket}:${clientIp(req)}`;
  const count = await redis(['INCR', key]);
  if (count === 1) await redis(['EXPIRE', key, windowSec]);
  return count <= limit;
}

export function sendJson(res, status, body) {
  res.status(status).json(body);
}
