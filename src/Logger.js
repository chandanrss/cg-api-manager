export class Logger {
  constructor(enabled = false, prefix = "[API]") {
    this.enabled = enabled;
    this.prefix = prefix;
  }

  log(...args) {
    if (this.enabled) {
      console.log(this.prefix, ...args);
    }
  }

  info(...args) {
    if (this.enabled) {
      console.info(this.prefix, ...args);
    }
  }

  warn(...args) {
    if (this.enabled) {
      console.warn(this.prefix, ...args);
    }
  }

  error(...args) {
    if (this.enabled) {
      console.error(this.prefix, ...args);
    }
  }
}