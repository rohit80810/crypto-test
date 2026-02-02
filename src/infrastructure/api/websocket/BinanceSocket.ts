import { TickerBatcher } from "../../../domain/services/TickerBatcher";

export class BinanceSocket {
  private ws: WebSocket | null = null;
  private attempts = 0;

  constructor(
    private streams: string[],
    private batcher: TickerBatcher
  ) {}

  connect() {
    this.ws = new WebSocket("wss://stream.binance.com:9443/ws");

    this.ws.onopen = () => {
      this.attempts = 0;

      this.ws?.send(JSON.stringify({
        method: "SUBSCRIBE",
        params: this.streams.map(s => `${s}@ticker`),
        id: 1,
      }));
    };

    this.ws.onmessage = (e) => {
      const data = JSON.parse(e.data);
      if (!data?.s || !data?.c) return;

      this.batcher.push(data.s, parseFloat(data.c));
    };

    this.ws.onclose = () => this.reconnect();
    this.ws.onerror = () => this.ws?.close();
  }

  private reconnect() {
    const delay = Math.min(30000, 1000 * 2 ** this.attempts++);
    setTimeout(() => this.connect(), delay);
  }
}
