import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./src/store";
import { TickerScreen } from "./src/presentation/screens/TickerScreen";
import { TickerBatcher } from "./src/domain/services/TickerBatcher";
import { applyBatch, setInitial } from "./src/application/tickerSlice";
import { fetchInitialPrices } from "./src/infrastructure/api/cryptoApi";
import { BinanceSocket } from "./src/infrastructure/api/websocket/BinanceSocket";
import { SafeAreaProvider } from "react-native-safe-area-context";

const STREAMS = ["btcusdt", "ethusdt", "solusdt"];

function Bootstrap() {
  useEffect(() => {
    const batcher = new TickerBatcher();

    // batch → redux dispatch
    batcher.subscribe((data) => {
      store.dispatch(applyBatch(data));
    });

    batcher.start(1000);

    const socket = new BinanceSocket(STREAMS, batcher);
    socket.connect();

    // Axios initial snapshot
    fetchInitialPrices(STREAMS).then((data) => {
      store.dispatch(setInitial(data));
    });
  }, []);

  return <TickerScreen />;
}

export default function App() {
  return (
    <Provider store={store}>
<SafeAreaProvider>
        <Bootstrap />
      </SafeAreaProvider>    </Provider>
  );
}
