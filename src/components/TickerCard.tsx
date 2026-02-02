import React, { useEffect, useRef } from "react";
import { Text, StyleSheet, Animated, View } from "react-native";
import { Coin } from "../domain/models/Coin";

export const TickerCard = React.memo(({ coin }: { coin: Coin }) => {
  const flashAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (coin.price === coin.prevPrice) return;

    flashAnim.setValue(1);

    Animated.timing(flashAnim, {
      toValue: 0,
      duration: 700,
      useNativeDriver: false, // backgroundColor cannot use native driver
    }).start();
  }, [coin.price]);

  const bgColor = flashAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [
      "#1e293b",
      coin.price > coin.prevPrice
        ? "rgba(0,255,0,0.35)"
        : "rgba(255,0,0,0.35)",
    ],
  });

  return (
    <Animated.View style={[styles.card, { backgroundColor: bgColor }]}>
      <View>
        <Text style={styles.symbol}>{coin.symbol}</Text>
      </View>

      <Text style={styles.price}>
        ${coin.price.toFixed(2)}
      </Text>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1e293b",
  },
  symbol: {
    color: "white",
    fontWeight: "600",
    fontSize: 15,
  },
  price: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
