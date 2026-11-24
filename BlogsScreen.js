import React, { useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LanguageContext } from "./LanguageContext";
import { useBlogs, paragraphs } from "./blogUtils";
import { LOCAL_IMAGES } from "./blogContent";

/* ── colours ─────────────────────────────────────────────── */
const C = {
  bg: "#F5F7FA",
  card: "#FFFFFF",
  primary: "#1A73E8",
  text: "#333333",
  muted: "#666666",
  border: "#E0E0E0",
};

/* ── Blog list screen ────────────────────────────────────── */
export default function BlogsScreen({ navigation }) {
  const { language } = useContext(LanguageContext);
  const { blogs, loading } = useBlogs();

  if (loading) {
    return (
      <View style={s.center}>
        <ActivityIndicator size="large" color={C.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={s.root} contentContainerStyle={s.list}>
      {blogs.map((blog) => (
        <TouchableOpacity
          key={blog.id}
          style={s.card}
          activeOpacity={0.7}
          onPress={() => navigation.navigate("BlogDetail", { blog })}
        >
          {blog.imageUrl ? (
            <Image
              source={{ uri: blog.imageUrl }}
              style={s.thumb}
              resizeMode="cover"
            />
          ) : null}
          <View style={s.cardBody}>
            <Text style={s.cardTitle} numberOfLines={2}>
              {blog.title}
            </Text>
            {blog.createdAt ? (
              <Text style={s.date}>
                {new Date(blog.createdAt).toLocaleDateString(
                  language === "fi" ? "fi-FI" : "en-GB"
                )}
              </Text>
            ) : null}
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={C.muted}
            style={s.chevron}
          />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

/* ── Blog detail screen ──────────────────────────────────── */
export function BlogDetailScreen({ route, navigation }) {
  const { blog } = route.params;

  const pars = paragraphs(blog.content);

  return (
    <ScrollView style={s.root} contentContainerStyle={s.detailPad}>
      <Text style={s.detailTitle}>{blog.title}</Text>

      {blog.imageUrl ? (
        <Image
          source={{ uri: blog.imageUrl }}
          style={s.heroImg}
          resizeMode="cover"
        />
      ) : null}

      {pars.map((p, i) => {
        /* ── local image: [LOCALIMG:key|caption] ── */
        const localImgMatch = p.match(/^\[LOCALIMG:(.*?)\|(.*)\]$/);
        if (localImgMatch) {
          const imgKey = localImgMatch[1];
          const caption = localImgMatch[2];
          const source = LOCAL_IMAGES[imgKey];
          if (source) {
            return (
              <View key={i} style={s.imgWrap}>
                <Image
                  source={source}
                  style={s.inlineImg}
                  resizeMode="cover"
                />
                {caption ? <Text style={s.caption}>{caption}</Text> : null}
              </View>
            );
          }
          return null;
        }

        /* ── remote image: [IMG:url|caption] ── */
        const imgMatch = p.match(/^\[IMG:(.*?)\|(.*)\]$/);
        if (imgMatch) {
          return (
            <View key={i} style={s.imgWrap}>
              <Image
                source={{ uri: imgMatch[1] }}
                style={s.inlineImg}
                resizeMode="cover"
              />
              {imgMatch[2] ? (
                <Text style={s.caption}>{imgMatch[2]}</Text>
              ) : null}
            </View>
          );
        }

        /* ── heading (short line, no terminal punctuation) ── */
        const isHeading =
          p.length < 60 && !/[.!?:;]$/.test(p) && !/^•/.test(p);

        if (isHeading) {
          return (
            <Text key={i} style={s.h2}>
              {p}
            </Text>
          );
        }

        /* ── normal paragraph ── */
        return (
          <Text key={i} style={s.para}>
            {p}
          </Text>
        );
      })}
    </ScrollView>
  );
}

/* ── styles ───────────────────────────────────────────────── */
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  list: { padding: 16, paddingBottom: 32 },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: C.card,
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  thumb: { width: 90, height: 90 },
  cardBody: { flex: 1, padding: 12 },
  cardTitle: { fontSize: 15, fontWeight: "600", color: C.text },
  date: { fontSize: 12, color: C.muted, marginTop: 4 },
  chevron: { paddingRight: 12 },

  detailPad: { padding: 16, paddingBottom: 40 },
  detailTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: C.text,
    marginBottom: 12,
  },
  heroImg: { width: "100%", height: 200, borderRadius: 10, marginBottom: 16 },
  imgWrap: { marginVertical: 12 },
  inlineImg: { width: "100%", height: 200, borderRadius: 8 },
  caption: {
    fontSize: 12,
    color: C.muted,
    textAlign: "center",
    marginTop: 4,
    fontStyle: "italic",
  },
  h2: {
    fontSize: 17,
    fontWeight: "600",
    color: C.text,
    marginTop: 16,
    marginBottom: 4,
  },
  para: {
    fontSize: 15,
    lineHeight: 22,
    color: C.text,
    marginBottom: 10,
  },
});
