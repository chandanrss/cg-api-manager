class DedupManager {
  constructor() {
    this.inFlight = new Map(); // key: requestKey, value: promise
  }

  getRequestKey(config) {
    return JSON.stringify({ url: config.url, method: config.method, data: config.data });
  }

  wrapRequest(config, promiseFn) {
    const key = this.getRequestKey(config);
    if (this.inFlight.has(key)) return this.inFlight.get(key);

    const promise = promiseFn().finally(() => this.inFlight.delete(key));
    this.inFlight.set(key, promise);
    return promise;
  }
}