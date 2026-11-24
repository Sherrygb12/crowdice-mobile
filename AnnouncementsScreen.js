import React from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { C, topPad } from "./theme";
import { useT } from "./i18n";

/* Announcements temporarily disabled — show empty state until real content is added. */
export default function AnnouncementsScreen({ lang = "en", onNavigate }) {
  const t = useT(lang);
  return (
    <View style={s.root}>
      <View style={s.topBar}>
        <TouchableOpacity onPress={() => onNavigate("home")} hitSlop={10} style={s.back}>
          <Ionicons name="arrow-back" size={22} color={C.text} />
        </TouchableOpacity>
        <Text style={s.title}>{t("announcements")}</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 18, paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
        <View style={s.stateBox}>
          <Ionicons name="notifications-off-outline" size={30} color={C.muted} />
          <Text style={s.stateText}>{t("no_announcements")}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: topPad, paddingBottom: 12, paddingHorizontal: 16, backgroundColor: "#FAFAFC" },
  back: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center", backgroundColor: "#EEF0F5" },
  title: { fontSize: 18, fontWeight: "700", color: C.blue },
  stateBox: { alignItems: "center", gap: 10, paddingVertical: 50, paddingHorizontal: 20 },
  stateText: { fontSize: 14, lineHeight: 21, color: C.muted, textAlign: "center" },
});