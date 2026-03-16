class RateLimiter {
  constructor(limit, interval) {
    this.limit = limit;
    this.interval = interval;
    this.tokens = limit;
    setInterval(() => (this.tokens = this.limit), interval);
  }

  async removeToken() {
    while (this.tokens <= 0) await new Promise(r => setTimeout(r, 50));
    this.tokens--;
  }
}