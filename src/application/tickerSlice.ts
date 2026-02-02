import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Coin } from "../domain/models/Coin";

type State = {
  coins: Record<string, Coin>;
};

const initialState: State = {
  coins: {},
};

const tickerSlice = createSlice({
  name: "ticker",
  initialState,
  reducers: {
    applyBatch(state, action: PayloadAction<Record<string, number>>) {
      for (const symbol in action.payload) {
        const price = action.payload[symbol];
        const prev = state.coins[symbol];

        state.coins[symbol] = {
          symbol,
          price,
          prevPrice: prev?.price ?? price,
        };
      }
    },

    setInitial(state, action: PayloadAction<Record<string, number>>) {
      for (const symbol in action.payload) {
        const price = action.payload[symbol];
        state.coins[symbol] = { symbol, price, prevPrice: price };
      }
    },
  },
});

export const { applyBatch, setInitial } = tickerSlice.actions;
export default tickerSlice.reducer;
