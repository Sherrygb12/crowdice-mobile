import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { C } from "./theme";

// Shared top header: menu + brand + notifications.
// Uses the device safe-area inset so the buttons never sit under the
// status bar / notch, and gives each button a full 44x44 tap target.
export default function AppHeader({ onNavigate }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.topBar, { paddingTop: Math.max(insets.top, 12) + 6 }]}>
      <TouchableOpacity
        onPress={() => onNavigate("menu")}
        style={s.iconBtn}
        hitSlop={12}
        activeOpacity={0.6}
        accessibilityRole="button"
      >
        <Ionicons name="menu" size={26} color={C.text} />
      </TouchableOpacity>
      <Image source={require("./assets/crowdice-logo.png")} style={s.logo} resizeMode="contain" />
      <TouchableOpacity
        onPress={() => onNavigate("notifications")}
        style={s.iconBtn}
        hitSlop={12}
        activeOpacity={0.6}
        accessibilityRole="button"
      >
        <Ionicons name="notifications-outline" size={24} color={C.text} />
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: 12, paddingHorizontal: 10, backgroundColor: "#FAFAFC", zIndex: 5 },
  iconBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  logo: { height: 36, width: 140 },
});
