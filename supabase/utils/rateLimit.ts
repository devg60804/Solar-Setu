// Simple in-memory rate limiter for edge functions
// In production, use Redis or Supabase storage

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  reset: number;
}

class RateLimiter {
  private requests: Map<string, { count: number; reset: number }>;
  private interval: number;
  private limit: number;

  constructor(interval: string, limit: number) {
    this.interval = typeof interval === 'string' ? this.parseInterval(interval) : interval;
    this.limit = limit;
    this.requests = new Map();
  }

  private parseInterval(str: number): number {
    // If already a number, return as-is
    return str;
  }

  check(ip: string): RateLimitResult {
    const now = Date.now();
    const key = ip;

    const entry = this.requests.get(key);

    if (!entry) {
      // First request from this IP
      this.requests.set(key, {
        count: 1,
        reset: now + this.interval,
      });
      return { allowed: true, remaining: this.limit - 1, reset: now + this.interval };
    }

    if (now >= entry.reset) {
      // Window reset
      this.requests.set(key, {
        count: 1,
        reset: now + this.interval,
      });
      return { allowed: true, remaining: this.limit - 1, reset: now + this.interval };
    }

    if (entry.count >= this.limit) {
      return { allowed: false, remaining: 0, reset: entry.reset };
    }

    entry.count += 1;
    this.requests.set(key, entry);
    return { allowed: true, remaining: this.limit - entry.count, reset: entry.reset };
  }
}

export function rateLimit(config: { interval: string | number; limit: number }) {
  const limiter = new RateLimiter(config.interval, config.limit);
  return {
    check: (ip?: string) => limiter.check(ip || 'unknown'),
  };
}

export default limiter;