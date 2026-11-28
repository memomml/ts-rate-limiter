/**
 * Token Bucket Rate Limiter for APIs and background workers.
 */
export class TokenBucket {
  private tokens: number;
  private lastRefillMs: number;

  constructor(
    private readonly capacity: number,
    private readonly refillRatePerSec: number,
    private readonly now: () => number = () => Date.now()
  ) {
    if (capacity <= 0 || refillRatePerSec <= 0) {
      throw new Error("Capacity and refillRatePerSec must be positive.");
    }
    this.tokens = capacity;
    this.lastRefillMs = this.now();
  }

  private refill(): void {
    const current = this.now();
    const elapsedSec = Math.max(0, (current - this.lastRefillMs) / 1000);
    this.tokens = Math.min(this.capacity, this.tokens + elapsedSec * this.refillRatePerSec);
    this.lastRefillMs = current;
  }

  public allow(cost = 1): boolean {
    this.refill();
    if (this.tokens >= cost) {
      this.tokens -= cost;
      return true;
    }
    return false;
  }

  public availableTokens(): number {
    this.refill();
    return Math.floor(this.tokens * 100) / 100;
  }
}
