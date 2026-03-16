import axios from "axios";
import { Queue } from "./Queue.js";
import { validate } from "./Validator.js";
import { retry } from "./Retry.js";
import { Logger } from "./Logger.js";

export class ApiManager {
  constructor(options = {}) {
    this.queue = new Queue(options.delay || 0);
    this.retry = options.retry || 0;
    this.logger = new Logger(options.debug || false);
  }

  request(config) {
    return new Promise((resolve, reject) => {
      this.queue.add(async () => {
        try {
          this.logger.log("Request Started:", config.url);

          if (config.requestSchema) {
            validate(config.requestSchema, config.data);
          }

          const response = await retry(() => axios(config), this.retry);

          if (config.responseSchema) {
            validate(config.responseSchema, response.data);
          }

          this.logger.log("Request Completed", config.url);

          resolve(response.data);
        } catch (err) {
          this.logger.error("Request Failed:", config.url, err.message);
          reject(err);
        }
      });
    });
  }
}

// Uses
// const api = new ApiManager({ debug: true, delay: 300, retry: 2 });