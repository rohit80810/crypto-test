import React from "react";
import {  Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FlashList } from "@shopify/flash-list";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import { TickerCard } from "../../components/TickerCard";

export function TickerScreen() {
  const coins = useSelector((s: RootState) =>
    Object.values(s.ticker.coins)
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>
        Crypto Ticker
      </Text>

      <FlashList
        data={coins}
        estimatedItemSize={70}
        keyExtractor={(i) => i.symbol}
        renderItem={({ item }) => <TickerCard coin={item} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#0f172a",
  },
  header: {
    color: "white",
    fontSize: 22,
    marginBottom: 12,
    fontWeight: "600",
  },
});
