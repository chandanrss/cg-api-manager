import axios from "axios";
import { Queue } from "./Queue.js";
import { validate } from "./Validator.js";
import { retry } from "./Retry.js";

export class ApiManager {
  constructor(options = {}) {
    this.queue = new Queue(options.delay || 0);
    this.retry = options.retry || 0;
  }

  request(config) {
    return new Promise((resolve, reject) => {
      this.queue.add(async () => {
        try {
          if (config.requestSchema) {
            validate(config.requestSchema, config.data);
          }

          const response = await retry(() => axios(config), this.retry);

          if (config.responseSchema) {
            validate(config.responseSchema, response.data);
          }

          resolve(response.data);
        } catch (err) {
          reject(err);
        }
      });
    });
  }
}
