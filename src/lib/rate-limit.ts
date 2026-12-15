/**
 * Límite simple en memoria para las rutas propias de la tienda.
 *
 * Sirve para un solo servidor (Docker). Cada generación de diseño cuesta
 * créditos de Gemini, así que se limita por visitante y con un tope diario
 * para todo el sitio.
 */
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export function hit(key: string, max: number, windowMs: number, now = Date.now()): boolean {
  const b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    if (buckets.size > 10_000) sweep(now);
    return true;
  }
  if (b.count >= max) return false;
  b.count += 1;
  return true;
}

function sweep(now: number) {
  buckets.forEach((b, k) => {
    if (b.resetAt <= now) buckets.delete(k);
  });
}

/** IP del visitante: Railway la pone en X-Real-IP; si no, el último salto de X-Forwarded-For. */
export function visitorIp(headers: Headers): string {
  const real = headers.get("x-real-ip")?.trim();
  if (real) return real;
  const fwd = headers.get("x-forwarded-for");
  const parts = fwd?.split(",").map((p) => p.trim()).filter(Boolean) ?? [];
  return parts[parts.length - 1] || "desconocida";
}
