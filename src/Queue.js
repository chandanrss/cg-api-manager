export class Queue {
  constructor(delay = 0) {
    this.queue = [];
    this.delay = delay;
    this.running = false;
  }

  add(task) {
    this.queue.push(task);
    this.run();
  }

  async run() {
    if (this.running) return;

    this.running = true;

    while (this.queue.length) {
      const task = this.queue.shift();
      await task();
      await new Promise(r => setTimeout(r, this.delay));
    }

    this.running = false;
  }
}


// Call 1
// (wait 500ms)
// Call 2
// (wait 500ms)
// Call 3