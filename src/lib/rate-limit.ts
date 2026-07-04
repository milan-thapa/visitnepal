/**
 * Rate limiting utility.
 *
 * Uses Upstash Redis when UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
 * are configured — this is the correct approach for serverless/edge
 * deployments where in-process memory resets on every function invocation.
 *
 * Falls back to an in-process Map when Upstash is not configured (dev only).
 */

// ─── Upstash path ─────────────────────────────────────────────────────────────

async function upstashCheck(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return true // skip — handled by fallback

  try {
    // Increment + set expiry atomically using a pipeline
    const pipeline = [
      ["INCR", key],
      ["EXPIRE", key, String(windowSeconds)],
    ]

    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(pipeline),
    })

    if (!res.ok) return true // fail open on Redis errors

    const data = await res.json()
    // data[0].result is the new count after INCR
    const count: number = data[0]?.result ?? 1
    return count <= limit
  } catch {
    return true // fail open
  }
}

// ─── In-process fallback (dev / single-instance only) ─────────────────────────

const fallbackMap = new Map<string, { count: number; resetAt: number }>()

function fallbackCheck(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now()
  const record = fallbackMap.get(key)

  if (!record || now > record.resetAt) {
    fallbackMap.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }

  if (record.count >= limit) return false
  record.count++
  return true
}

// ─── Public API ───────────────────────────────────────────────────────────────

export interface RateLimitConfig {
  /** Unique prefix, e.g. "search" or "contact" */
  prefix: string
  /** Maximum number of allowed requests per window */
  limit: number
  /** Window duration in seconds */
  windowSeconds: number
}

/**
 * Returns `true` if the request is within the rate limit, `false` if exceeded.
 */
export async function checkRateLimit(
  identifier: string,
  config: RateLimitConfig
): Promise<boolean> {
  const key = `ratelimit:${config.prefix}:${identifier}`

  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    return upstashCheck(key, config.limit, config.windowSeconds)
  }

  // Development fallback
  return fallbackCheck(key, config.limit, config.windowSeconds * 1000)
}

/**
 * Extract the best available client identifier from request headers.
 */
export function getClientIdentifier(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")
  if (forwarded) {
    // x-forwarded-for can be a comma-separated list; take the first IP
    return forwarded.split(",")[0].trim()
  }
  return headers.get("x-real-ip") ?? "unknown"
}
