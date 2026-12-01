import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { C, shadow, topPad } from "./theme";

const Q = {
  en: {
    title: "Quick Questionnaire",
    intro: "Help the study by answering below. All questions are optional.",
    river: "Name of the river", river_ph: "e.g. Oulujoki",

    uses_q: "What kind of recreational or practical use do you make of river ice?",
    use_ski: "Skiing", use_snow: "Snowmobiling", use_fish: "Fishing", use_skate: "Skating", use_cycle: "Cycling", use_road: "Use of an ice road", use_other: "Something else", use_none: "Nothing",

    flood_q: "How does river ice flooding affect your life?",
    fl_adapt: "Adaptation measures (flood barrier, plinth protection etc.)", fl_struct: "Structural damages (building, pier etc.)", fl_env: "Environmental damages (forest, farmland, yard etc.)", fl_none: "No effect", fl_other: "Something else",

    advice_q: "What advice would you give to younger generations regarding river ice?",
    adv_caution: "A cautionary tale (of what kind?)", adv_hazard: "Definition of hazardous river ice conditions (how?)", adv_thick: "Check the thickness of the ice (when are conditions safe?)", adv_other: "Something else", adv_nothing: "Nothing",

    other_ph: "Please specify…",
    submit: "Submit", submitting: "Submitting…",
    done_title: "Thank you!", done_sub: "Your answers help the river ice research.", done_btn: "Back to Home",
    err: "Could not submit. Please try again.",
  },
  fi: {
    title: "Pikakysely",
    intro: "Auta tutkimusta vastaamalla alla oleviin kysymyksiin. Kaikki kysymykset ovat valinnaisia.",
    river: "Joen nimi", river_ph: "esim. Oulujoki",

    uses_q: "Millaiseen virkistys- tai hyötykäyttöön käytät jokijäätä?",
    use_ski: "Hiihto", use_snow: "Moottorikelkkailu", use_fish: "Kalastus", use_skate: "Luistelu", use_cycle: "Pyöräily", use_road: "Jäätien käyttö", use_other: "Jotain muuta", use_none: "En mihinkään",

    flood_q: "Miten jääpatotulviminen vaikuttaa elämääsi?",
    fl_adapt: "Sopeutumistoimet (tulvapenkere, sokkelin suojaus jne.)", fl_struct: "Rakenteelliset vahingot (rakennus, laituri jne.)", fl_env: "Ympäristövahingot (metsä, viljelysmaa, piha jne.)", fl_none: "Ei vaikutusta", fl_other: "Jotain muuta",

    advice_q: "Millaisia neuvoja antaisit nuoremmille sukupolville jokijäähän liittyen?",
    adv_caution: "Varoittava tarina (millainen?)", adv_hazard: "Vaarallisten jokijääolosuhteiden määrittely (miten?)", adv_thick: "Tarkista jään paksuus (milloin olosuhteet ovat turvalliset?)", adv_other: "Jotain muuta", adv_nothing: "Ei mitään",

    other_ph: "Tarkenna…",
    submit: "Lähetä", submitting: "Lähetetään…",
    done_title: "Kiitos!", done_sub: "Vastauksesi auttavat jokijään tutkimusta.", done_btn: "Takaisin kotiin",
    err: "Lähetys epäonnistui. Yritä uudelleen.",
  },
};

export default function QuestionnaireScreen({ apiUrl = "https://appapi.crowdice.fi", token, lang, onNavigate }) {
  const q = Q[lang === "fi" ? "fi" : "en"];

  const [river, setRiver] = useState("");
  const [curUses, setCurUses] = useState([]);
  const [curFlood, setCurFlood] = useState([]);
  const [advice, setAdvice] = useState([]);

  // "Something else" free-text fields
  const [usesOtherText, setUsesOtherText] = useState("");
  const [floodOtherText, setFloodOtherText] = useState("");
  const [adviceOtherText, setAdviceOtherText] = useState("");

  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const toggle = (arr, set, v) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const submit = async () => {
    setSending(true); setError("");
    try {
      const body = {
        river_name: river,
        section: "questionnaire",
        cur_uses: JSON.stringify(curUses),
        cur_uses_other: curUses.includes("other") ? usesOtherText : "",
        cur_flood: JSON.stringify(curFlood),
        cur_flood_other: curFlood.includes("other") ? floodOtherText : "",
        advice: JSON.stringify(advice),
        advice_other: advice.includes("other") ? adviceOtherText : "",
      };
      const res = await fetch(apiUrl + "/future-survey", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
        body: JSON.stringify(body),
      });
      if (res.ok) setDone(true); else setError(q.err);
    } catch (e) { setError(q.err); }
    setSending(false);
  };

  const Chip = ({ active, label, onPress }) => (
    <TouchableOpacity style={[s.chip, active && s.chipOn]} onPress={onPress} activeOpacity={0.85}>
      <Text style={[s.chipText, active && { color: "#fff" }]}>{label}</Text>
    </TouchableOpacity>
  );

  if (done) {
    return (
      <View style={[s.root, { alignItems: "center", justifyContent: "center", padding: 30 }]}>
        <View style={s.okCircle}><Ionicons name="checkmark" size={44} color="#fff" /></View>
        <Text style={s.okTitle}>{q.done_title}</Text>
        <Text style={s.okSub}>{q.done_sub}</Text>
        <TouchableOpacity style={s.okBtn} onPress={() => onNavigate("home")}><Text style={s.okBtnText}>{q.done_btn}</Text></TouchableOpacity>
      </View>
    );
  }

  const usesOpts = [["ski", q.use_ski], ["snow", q.use_snow], ["fish", q.use_fish], ["skate", q.use_skate], ["cycle", q.use_cycle], ["road", q.use_road], ["other", q.use_other], ["none", q.use_none]];
  const floodOpts = [["adapt", q.fl_adapt], ["struct", q.fl_struct], ["env", q.fl_env], ["none", q.fl_none], ["other", q.fl_other]];
  const adviceOpts = [["caution", q.adv_caution], ["hazard", q.adv_hazard], ["thick", q.adv_thick], ["other", q.adv_other], ["nothing", q.adv_nothing]];

  return (
    <View style={s.root}>
      <View style={s.topBar}>
        <TouchableOpacity onPress={() => onNavigate("home")} hitSlop={10} style={s.back}><Ionicons name="arrow-back" size={22} color={C.text} /></TouchableOpacity>
        <Text style={s.title}>{q.title}</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 150 }} showsVerticalScrollIndicator={false}>
        {/* ── River name ── */}
        <Text style={s.intro}>{q.intro}</Text>
        <Text style={[s.label, { marginTop: 10 }]}>{q.river}</Text>
        <View style={[s.input, shadow]}>
          <Ionicons name="water-outline" size={18} color={C.muted} />
          <TextInput value={river} onChangeText={setRiver} placeholder={q.river_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
        </View>

        <View style={[s.section, shadow]}>
          {/* ── Uses / interaction ── */}
          <Text style={s.label}>{q.uses_q}</Text>
          <View style={s.grid}>
            {usesOpts.map(([v, lbl]) => <Chip key={v} active={curUses.includes(v)} label={lbl} onPress={() => toggle(curUses, setCurUses, v)} />)}
          </View>
          {curUses.includes("other") && (
            <View style={[s.input, shadow, { marginTop: 8 }]}>
              <TextInput value={usesOtherText} onChangeText={setUsesOtherText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
            </View>
          )}

          {/* ── Flood impact ── */}
          <Text style={s.label}>{q.flood_q}</Text>
          <View style={s.grid}>
            {floodOpts.map(([v, lbl]) => <Chip key={v} active={curFlood.includes(v)} label={lbl} onPress={() => toggle(curFlood, setCurFlood, v)} />)}
          </View>
          {curFlood.includes("other") && (
            <View style={[s.input, shadow, { marginTop: 8 }]}>
              <TextInput value={floodOtherText} onChangeText={setFloodOtherText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
            </View>
          )}

          {/* ── Advice ── */}
          <Text style={s.label}>{q.advice_q}</Text>
          <View style={s.grid}>
            {adviceOpts.map(([v, lbl]) => <Chip key={v} active={advice.includes(v)} label={lbl} onPress={() => toggle(advice, setAdvice, v)} />)}
          </View>
          {advice.includes("other") && (
            <View style={[s.input, shadow, { marginTop: 8 }]}>
              <TextInput value={adviceOtherText} onChangeText={setAdviceOtherText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
            </View>
          )}
        </View>

        {error ? <Text style={s.error}>{error}</Text> : null}
        <TouchableOpacity style={[s.submit, sending && { opacity: 0.6 }]} disabled={sending} onPress={submit} activeOpacity={0.88}>
          {sending ? <ActivityIndicator color="#fff" /> : <Text style={s.submitText}>{q.submit}</Text>}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg, paddingTop: topPad },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: 10, paddingHorizontal: 16 },
  back: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center", backgroundColor: "#EEF0F5" },
  title: { fontSize: 20, fontWeight: "800", color: C.text },
  intro: { fontSize: 14, lineHeight: 20, color: C.body, marginBottom: 6 },
  section: { backgroundColor: "#fff", borderRadius: 16, padding: 16, marginTop: 14, gap: 2 },
  label: { fontSize: 15, fontWeight: "700", color: C.text, marginTop: 14, marginBottom: 8 },
  input: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#fff", borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderColor: C.line },
  inputText: { flex: 1, fontSize: 15, color: C.text },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#F3F4F6", borderWidth: 1, borderColor: "#E5E7EB" },
  chipOn: { backgroundColor: C.blue, borderColor: C.blue },
  chipText: { fontSize: 13, fontWeight: "600", color: C.body },
  submit: { marginTop: 20, backgroundColor: C.blue, borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  submitText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  error: { color: "#EF4444", fontSize: 13, textAlign: "center", marginTop: 8 },
  okCircle: { width: 70, height: 70, borderRadius: 35, backgroundColor: "#22C55E", alignItems: "center", justifyContent: "center", marginBottom: 16 },
  okTitle: { fontSize: 22, fontWeight: "800", color: C.text, marginBottom: 6 },
  okSub: { fontSize: 14, color: C.body, textAlign: "center", marginBottom: 20 },
  okBtn: { backgroundColor: C.blue, borderRadius: 14, paddingHorizontal: 28, paddingVertical: 12 },
  okBtnText: { color: "#fff", fontSize: 15, fontWeight: "700" },
});
