
class StopWatch {
    private offset: any;
    private clock: any;
    private interval: any;
    constructor() {
      this.reset();
    }

    public start(): void {
      if (!this.interval) {
        this.offset   = Date.now();
        this.interval = setInterval(this.update);
      }
    }

    public stop(): void {
      if (this.interval) {
        clearInterval(this.interval);
        this.interval = null;
      }
    }

    public reset(): void {
      this.clock = 0;
    }

    private update(): void {
      this.clock += this.delta();
    }

    private delta(): number {
      const now:number = Date.now();
      const delta:number   = now - this.offset;
      this.offset = now;
      return delta;
    }
}

export default StopWatch;
