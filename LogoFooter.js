import React from "react";
import { View, Image, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const crowdiceLogo = require("./assets/crowdice-round-logo.png");
const we3Logo = require("./assets/we3-logo.png");

export default function LogoFooter() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.strip, { paddingBottom: Math.max(6, insets.bottom) }]}>
      <Image source={crowdiceLogo} style={s.logoCrowdice} resizeMode="contain" />
      <Image source={we3Logo} style={s.logoWe3} resizeMode="contain" />
    </View>
  );
}

const s = StyleSheet.create({
  strip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 18,
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: "#FAFAFC",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E5E7EB",
  },
  logoCrowdice: { width: 36, height: 36, borderRadius: 18 },
  logoWe3: { width: 120, height: 36 },
});
