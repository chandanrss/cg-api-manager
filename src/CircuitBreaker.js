class CircuitBreaker {
  constructor(failureThreshold = 5, cooldown = 10000) {
    this.failures = 0;
    this.open = false;
    this.cooldown = cooldown;
  }

  async call(fn) {
    if (this.open) throw new Error("Circuit Open");

    try {
      const result = await fn();
      this.failures = 0;
      return result;
    } catch (err) {
      this.failures++;
      if (this.failures >= 5) {
        this.open = true;
        setTimeout(() => (this.open = false), this.cooldown);
      }
      throw err;
    }
  }
}