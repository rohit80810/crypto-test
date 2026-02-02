import axios from "axios";

export const cryptoApi = axios.create({
  baseURL: "https://api.binance.com/api/v3",
});

export async function fetchInitialPrices(symbols: string[]) {
  const res = await cryptoApi.get("/ticker/price");
  const map: Record<string, number> = {};

  res.data.forEach((item: any) => {
    if (symbols.includes(item.symbol.toLowerCase())) {
      map[item.symbol] = parseFloat(item.price);
    }
  });

  return map;
}
