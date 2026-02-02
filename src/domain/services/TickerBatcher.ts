type PriceMap = Record<string, number>;

export class TickerBatcher {
  private buffer: PriceMap = {};
  private listeners: ((data: PriceMap) => void)[] = [];

  push(symbol: string, price: number) {
    this.buffer[symbol] = price;
  }

  subscribe(listener: (data: PriceMap) => void) {
    this.listeners.push(listener);
  }

  start(intervalMs = 1000) {
    setInterval(() => {
      if (!Object.keys(this.buffer).length) return;

      const snapshot = { ...this.buffer };
      this.buffer = {};
      this.listeners.forEach(l => l(snapshot));
    }, intervalMs);
  }
}
