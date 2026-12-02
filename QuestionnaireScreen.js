import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput, Image, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { C, shadow, topPad } from "./theme";
import { useT } from "./i18n";

// Real river-ice photos from the CrowdICE thesis (Appendix 3; photos: Knut Alfredsen, NTNU)
const ICE_IMG = {
  skim_ice: require("./assets/ice_skim.jpg"),
  border_ice: require("./assets/ice_border.jpg"),
  frazil_ice: require("./assets/ice_frazil.jpg"),
  pancake_ice: require("./assets/ice_pancake.jpg"),
};
const ICE = ["skim_ice", "border_ice", "frazil_ice", "pancake_ice"];

const Q = {
  en: {
    title: "Quick Questionnaire",
    intro: "Answer either or both sections. All questions are optional.",
    river: "Name of the river", river_ph: "e.g. Oulujoki",

    /* ── Tab labels ── */
    tab_experience: "Your Experience",
    tab_future: "Future Expectations",

    /* ── Your Experience ── */
    uses_q: "Your interaction with river ice? (you can choose more than one option)",
    use_ski: "Skiing", use_snow: "Snowmobiling", use_fish: "Fishing", use_skate: "Skating", use_cycle: "Cycling", use_road: "Use of an ice road", use_other: "Something else", use_none: "Nothing",

    flood_q: "How does river ice flooding affect your life? (you can choose more than one option)",
    fl_adapt: "Adaptation measures (flood barrier, plinth protection etc.)", fl_struct: "Structural damages (building, pier etc.)", fl_env: "Environmental damages (forest, farmland, yard etc.)", fl_none: "No effect", fl_other: "Something else",

    advice_q: "What advice would you give to younger generations regarding river ice?",
    adv_caution: "A cautionary tale (of what kind?)", adv_hazard: "Definition of hazardous river ice conditions (how?)", adv_thick: "Check the thickness of the ice (when are conditions safe?)", adv_other: "Something else", adv_nothing: "Nothing",

    /* ── Future Expectations ── */
    fut_river: "Name of the river", fut_river_ph: "e.g. Oulujoki",
    dur_q: "How would you imagine the duration of the winter ice cover in the river will be in the future?",
    dur_longer: "Longer than nowadays", dur_shorter: "Shorter than nowadays", dur_same: "The same as nowadays",
    fut_ice_q: "What types of river ice would you imagine in the river in future? (multiple answers allowed)",
    fut_flood_q: "How do you think river ice jam flooding will affect your life in future? (you can choose more than one option)",
    improve_q: "In what ways do you think that the situation with river ice can be improved?",
    imp_no: "No need for action", imp_yes: "Need for action", imp_cant: "I don't know",

    /* ── Shared labels ── */
    other: "Something else", cant: "I can't specify / None",
    other_ph: "Please specify…",
    submit: "Submit", submitting: "Submitting…",
    done_title: "Thank you!", done_sub: "Your answers help the river ice research.", done_btn: "Back to Home",
    err: "Could not submit. Please try again.",
  },
  fi: {
    title: "Pikakysely",
    intro: "Vastaa jompaankumpaan tai molempiin osioihin. Kaikki kysymykset ovat valinnaisia.",
    river: "Joen nimi", river_ph: "esim. Oulujoki",

    /* ── Tab labels ── */
    tab_experience: "Kokemuksesi",
    tab_future: "Tulevaisuuden odotukset",

    /* ── Your Experience ── */
    uses_q: "Millaiseen virkistys- tai hyötykäyttöön käytät jokijäätä? (voit valita useita)",
    use_ski: "Hiihto", use_snow: "Moottorikelkkailu", use_fish: "Kalastus", use_skate: "Luistelu", use_cycle: "Pyöräily", use_road: "Jäätien käyttö", use_other: "Jotain muuta", use_none: "En mihinkään",

    flood_q: "Miten jääpatotulviminen vaikuttaa elämääsi? (voit valita useita)",
    fl_adapt: "Sopeutumistoimet (tulvapenkere, sokkelin suojaus jne.)", fl_struct: "Rakenteelliset vahingot (rakennus, laituri jne.)", fl_env: "Ympäristövahingot (metsä, viljelysmaa, piha jne.)", fl_none: "Ei vaikutusta", fl_other: "Jotain muuta",

    advice_q: "Millaisia neuvoja antaisit nuoremmille sukupolville jokijäähän liittyen?",
    adv_caution: "Varoittava tarina (millainen?)", adv_hazard: "Vaarallisten jokijääolosuhteiden määrittely (miten?)", adv_thick: "Tarkista jään paksuus (milloin olosuhteet ovat turvalliset?)", adv_other: "Jotain muuta", adv_nothing: "Ei mitään",

    /* ── Future Expectations ── */
    fut_river: "Joen nimi", fut_river_ph: "esim. Oulujoki",
    dur_q: "Miten kuvittelet joen talvisen jääpeitteen keston tulevaisuudessa?",
    dur_longer: "Pidempi kuin nykyisin", dur_shorter: "Lyhyempi kuin nykyisin", dur_same: "Samanlainen kesto kuin nykyisin",
    fut_ice_q: "Mitä jäätyyppejä kuvittelet joessa tulevaisuudessa? (voit valita useita)",
    fut_flood_q: "Miten luulet jääpatotulvien vaikuttavan elämääsi tulevaisuudessa? (voit valita useita)",
    improve_q: "Miten jokijäätilannetta voitaisiin mielestäsi parantaa?",
    imp_no: "Ei tarvetta toimille", imp_yes: "Tarvitaan toimia", imp_cant: "En tiedä",

    /* ── Shared labels ── */
    other: "Jokin muu", cant: "En osaa sanoa / Ei mitään",
    other_ph: "Tarkenna…",
    submit: "Lähetä", submitting: "Lähetetään…",
    done_title: "Kiitos!", done_sub: "Vastauksesi auttavat jokijään tutkimusta.", done_btn: "Takaisin kotiin",
    err: "Lähetys epäonnistui. Yritä uudelleen.",
  },
};

export default function QuestionnaireScreen({ apiUrl = "https://appapi.crowdice.fi", token, lang, onNavigate }) {
  const t = useT(lang);
  const q = Q[lang === "fi" ? "fi" : "en"];

  const [tab, setTab] = useState("experience"); // "experience" | "future"

  // ── Experience state ──
  const [river, setRiver] = useState("");
  const [curUses, setCurUses] = useState([]);
  const [curFlood, setCurFlood] = useState([]);
  const [advice, setAdvice] = useState([]);
  // "Something else" / sub-prompt text fields
  const [usesOtherText, setUsesOtherText] = useState("");
  const [floodOtherText, setFloodOtherText] = useState("");
  const [cautionText, setCautionText] = useState("");
  const [hazardText, setHazardText] = useState("");
  const [thickText, setThickText] = useState("");
  const [adviceOtherText, setAdviceOtherText] = useState("");

  // ── Future state ──
  const [futRiver, setFutRiver] = useState("");
  const [futDur, setFutDur] = useState(null);
  const [futIce, setFutIce] = useState([]);
  const [futFlood, setFutFlood] = useState([]);
  const [improve, setImprove] = useState(null);
  const [futIceOtherText, setFutIceOtherText] = useState("");
  const [futFloodOtherText, setFutFloodOtherText] = useState("");
  const [improveText, setImproveText] = useState("");

  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const toggle = (arr, set, v) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const submit = async () => {
    setSending(true); setError("");
    try {
      const body = {
        river_name: river,
        section: "experience_and_future",
        // Experience
        cur_uses: JSON.stringify(curUses),
        cur_uses_other: curUses.includes("other") ? usesOtherText : "",
        cur_flood: JSON.stringify(curFlood),
        cur_flood_other: curFlood.includes("other") ? floodOtherText : "",
        advice: JSON.stringify(advice),
        advice_caution_detail: advice.includes("caution") ? cautionText : "",
        advice_hazard_detail: advice.includes("hazard") ? hazardText : "",
        advice_thick_detail: advice.includes("thick") ? thickText : "",
        advice_other: advice.includes("other") ? adviceOtherText : "",
        // Future
        future_river_name: futRiver,
        duration: futDur,
        ice_types: JSON.stringify(futIce),
        ice_types_other: futIce.includes("other") ? futIceOtherText : "",
        flood_impact: JSON.stringify(futFlood),
        flood_impact_other: futFlood.includes("other") ? futFloodOtherText : "",
        improvement: improve,
        improvement_detail: improve === "yes" ? improveText : "",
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

  // Ice-type selector with real photos (used in Future tab)
  const IceGrid = ({ selected, onToggle }) => (
    <View style={{ gap: 10 }}>
      {ICE.map((id) => {
        const on = selected.includes(id);
        return (
          <TouchableOpacity key={id} style={[s.iceCard, on && s.iceCardOn]} onPress={() => onToggle(id)} activeOpacity={0.85}>
            <Image source={ICE_IMG[id]} style={s.iceImg} resizeMode="cover" />
            <View style={s.iceRow}>
              <Text style={[s.iceName, on && { color: "#fff" }]}>{t(id)}</Text>
              {on && <Ionicons name="checkmark-circle" size={20} color="#fff" style={{ marginLeft: "auto" }} />}
            </View>
          </TouchableOpacity>
        );
      })}
      <View style={s.grid}>
        <Chip active={selected.includes("other")} label={q.other} onPress={() => onToggle("other")} />
        <Chip active={selected.includes("none")} label={q.cant} onPress={() => onToggle("none")} />
      </View>
    </View>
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
  const futFloodOpts = [["adapt", q.fl_adapt], ["struct", q.fl_struct], ["env", q.fl_env], ["none", q.fl_none], ["other", q.fl_other]];

  return (
    <View style={s.root}>
      <View style={s.topBar}>
        <TouchableOpacity onPress={() => onNavigate("home")} hitSlop={10} style={s.back}><Ionicons name="arrow-back" size={22} color={C.text} /></TouchableOpacity>
        <Text style={s.title}>{q.title}</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* ── River name ── */}
      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <Text style={s.intro}>{q.intro}</Text>
        <Text style={[s.label, { marginTop: 10 }]}>{q.river}</Text>
        <View style={[s.input, shadow]}>
          <Ionicons name="water-outline" size={18} color={C.muted} />
          <TextInput value={river} onChangeText={setRiver} placeholder={q.river_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
        </View>
      </View>

      {/* ── Tab bar ── */}
      <View style={s.tabBar}>
        <TouchableOpacity
          style={[s.tab, tab === "experience" && s.tabOn]}
          onPress={() => setTab("experience")}
          activeOpacity={0.8}
        >
          <Ionicons name="snow-outline" size={18} color={tab === "experience" ? C.blue : C.muted} />
          <Text style={[s.tabText, tab === "experience" && s.tabTextOn]}>{q.tab_experience}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[s.tab, tab === "future" && s.tabOn]}
          onPress={() => setTab("future")}
          activeOpacity={0.8}
        >
          <Ionicons name="trending-up-outline" size={18} color={tab === "future" ? C.blue : C.muted} />
          <Text style={[s.tabText, tab === "future" && s.tabTextOn]}>{q.tab_future}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 150 }} showsVerticalScrollIndicator={false}>
        {/* ── Your Experience tab ── */}
        {tab === "experience" && (
          <View style={[s.section, shadow]}>
            <Text style={s.label}>{q.uses_q}</Text>
            <View style={s.grid}>
              {usesOpts.map(([v, lbl]) => <Chip key={v} active={curUses.includes(v)} label={lbl} onPress={() => toggle(curUses, setCurUses, v)} />)}
            </View>
            {curUses.includes("other") && (
              <View style={[s.input, shadow, { marginTop: 8 }]}>
                <TextInput value={usesOtherText} onChangeText={setUsesOtherText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
              </View>
            )}

            <Text style={s.label}>{q.flood_q}</Text>
            <View style={s.grid}>
              {floodOpts.map(([v, lbl]) => <Chip key={v} active={curFlood.includes(v)} label={lbl} onPress={() => toggle(curFlood, setCurFlood, v)} />)}
            </View>
            {curFlood.includes("other") && (
              <View style={[s.input, shadow, { marginTop: 8 }]}>
                <TextInput value={floodOtherText} onChangeText={setFloodOtherText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
              </View>
            )}

            <Text style={s.label}>{q.advice_q}</Text>
            <View style={s.grid}>
              {adviceOpts.map(([v, lbl]) => <Chip key={v} active={advice.includes(v)} label={lbl} onPress={() => toggle(advice, setAdvice, v)} />)}
            </View>
            {advice.includes("caution") && (
              <View style={[s.input, shadow, { marginTop: 8 }]}>
                <TextInput value={cautionText} onChangeText={setCautionText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
              </View>
            )}
            {advice.includes("hazard") && (
              <View style={[s.input, shadow, { marginTop: 8 }]}>
                <TextInput value={hazardText} onChangeText={setHazardText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
              </View>
            )}
            {advice.includes("thick") && (
              <View style={[s.input, shadow, { marginTop: 8 }]}>
                <TextInput value={thickText} onChangeText={setThickText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
              </View>
            )}
            {advice.includes("other") && (
              <View style={[s.input, shadow, { marginTop: 8 }]}>
                <TextInput value={adviceOtherText} onChangeText={setAdviceOtherText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
              </View>
            )}
          </View>
        )}

        {/* ── Future Expectations tab ── */}
        {tab === "future" && (
          <View style={[s.section, shadow]}>
            <Text style={s.label}>{q.dur_q}</Text>
            <View style={s.grid}>
              <Chip active={futDur === "longer"} label={q.dur_longer} onPress={() => setFutDur("longer")} />
              <Chip active={futDur === "shorter"} label={q.dur_shorter} onPress={() => setFutDur("shorter")} />
              <Chip active={futDur === "same"} label={q.dur_same} onPress={() => setFutDur("same")} />
            </View>

            <Text style={s.label}>{q.fut_ice_q}</Text>
            <IceGrid selected={futIce} onToggle={(id) => toggle(futIce, setFutIce, id)} />
            {futIce.includes("other") && (
              <View style={[s.input, shadow, { marginTop: 8 }]}>
                <TextInput value={futIceOtherText} onChangeText={setFutIceOtherText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
              </View>
            )}

            <Text style={s.label}>{q.fut_flood_q}</Text>
            <View style={s.grid}>
              {futFloodOpts.map(([v, lbl]) => <Chip key={v} active={futFlood.includes(v)} label={lbl} onPress={() => toggle(futFlood, setFutFlood, v)} />)}
            </View>
            {futFlood.includes("other") && (
              <View style={[s.input, shadow, { marginTop: 8 }]}>
                <TextInput value={futFloodOtherText} onChangeText={setFutFloodOtherText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
              </View>
            )}

            <Text style={s.label}>{q.improve_q}</Text>
            <View style={s.grid}>
              <Chip active={improve === "no"} label={q.imp_no} onPress={() => setImprove("no")} />
              <Chip active={improve === "yes"} label={q.imp_yes} onPress={() => setImprove("yes")} />
              <Chip active={improve === "cant"} label={q.imp_cant} onPress={() => setImprove("cant")} />
            </View>
            {improve === "yes" && (
              <View style={[s.input, shadow, { marginTop: 8 }]}>
                <TextInput value={improveText} onChangeText={setImproveText} placeholder={q.other_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
              </View>
            )}
          </View>
        )}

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
  tabBar: { flexDirection: "row", marginHorizontal: 16, marginTop: 12, borderRadius: 12, backgroundColor: "#F3F4F6", padding: 3 },
  tab: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 10, borderRadius: 10 },
  tabOn: { backgroundColor: "#fff", ...shadow },
  tabText: { fontSize: 13, fontWeight: "600", color: C.muted },
  tabTextOn: { color: C.blue },
  section: { backgroundColor: "#fff", borderRadius: 16, padding: 16, marginTop: 14, gap: 2 },
  label: { fontSize: 15, fontWeight: "700", color: C.text, marginTop: 14, marginBottom: 8 },
  input: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#fff", borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderColor: C.line },
  inputText: { flex: 1, fontSize: 15, color: C.text },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#F3F4F6", borderWidth: 1, borderColor: "#E5E7EB" },
  chipOn: { backgroundColor: C.blue, borderColor: C.blue },
  chipText: { fontSize: 13, fontWeight: "600", color: C.body },
  iceCard: { borderRadius: 12, overflow: "hidden", backgroundColor: "#F9FAFB", borderWidth: 1, borderColor: "#E5E7EB" },
  iceCardOn: { borderColor: C.blue, backgroundColor: C.blue },
  iceImg: { width: "100%", height: 120 },
  iceRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingVertical: 8 },
  iceName: { fontSize: 14, fontWeight: "600", color: C.text },
  submit: { marginTop: 20, backgroundColor: C.blue, borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  submitText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  error: { color: "#EF4444", fontSize: 13, textAlign: "center", marginTop: 8 },
  okCircle: { width: 70, height: 70, borderRadius: 35, backgroundColor: "#22C55E", alignItems: "center", justifyContent: "center", marginBottom: 16 },
  okTitle: { fontSize: 22, fontWeight: "800", color: C.text, marginBottom: 6 },
  okSub: { fontSize: 14, color: C.body, textAlign: "center", marginBottom: 20 },
  okBtn: { backgroundColor: C.blue, borderRadius: 14, paddingHorizontal: 28, paddingVertical: 12 },
  okBtnText: { color: "#fff", fontSize: 15, fontWeight: "700" },
});
