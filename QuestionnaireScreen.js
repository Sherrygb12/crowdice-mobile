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
    river: "River name", river_ph: "Kiiminkijoki",

    /* ── Tab labels ── */
    tab_current: "Current Condition",
    tab_future: "Future Expectations",

    /* ── Current Condition ── */
    cond_q: "How would you describe the Kiiminkijoki river now?",
    partly: "Partially frozen", fully: "Entirely frozen", noice: "No ice",
    further_info: "Further information",
    further_ph: "Any additional details…",
    cur_ice_q: "What river ice types are present in Kiiminkijoki river currently? (multiple answers allowed)",
    leave_q: "What time would you assume the river ice leaves this year?", leave_ph: "e.g. late April",
    uses_q: "For what purposes do you use Kiiminkijoki river ice nowadays? (multiple answers allowed)",
    flood_q: "How does the Kiiminkijoki river ice flooding affect your life? (you can choose more than one option)",
    advice_q: "What advice would you give to younger generations regarding river ice?",
    adv_caution: "A cautionary tale (of what kind?)", adv_hazard: "Definition of hazardous river ice conditions (how?)", adv_thick: "Check the thickness of the ice (when are conditions safe?)", adv_other: "Something else", adv_nothing: "Nothing",

    /* ── Future Expectations ── */
    dur_q: "How would you imagine the duration of the winter ice cover in Kiiminkijoki river is in the future?",
    dur_longer: "Longer than nowadays", dur_shorter: "Shorter than nowadays", dur_same: "The same kind of duration as nowadays",
    fut_ice_q: "What types of river ice would you imagine in the Kiiminkijoki river in future? (multiple answers allowed)",
    fut_flood_q: "How do you think Kiiminkijoki river ice dam flooding will affect your life in future? (you can choose more than one option)",
    improve_q: "In what ways do you think that the situation with river ice can be improved?",
    imp_no: "No need for action", imp_yes: "Need for action", imp_cant: "I don't know",

    /* ── Shared labels ── */
    fl_adapt: "Adaptation measures (flood barrier, plinth protection etc.)", fl_struct: "Structural damages (building, pier etc.)", fl_env: "Environmental damages (forest, farmland, yard etc.)", fl_none: "No effect", fl_other: "Something else",
    use_ski: "Skiing", use_snow: "Snowmobiling", use_fish: "Fishing", use_skate: "Skating", use_cycle: "Cycling", use_road: "Use of an ice road", use_other: "Something else", use_none: "Nothing",
    other: "Something else", cant: "I can't specify / None",
    submit: "Submit", submitting: "Submitting…",
    done_title: "Thank you!", done_sub: "Your answers help the river ice research.", done_btn: "Back to Home",
    err: "Could not submit. Please try again.",
  },
  fi: {
    title: "Pikakysely",
    intro: "Vastaa jompaankumpaan tai molempiin osioihin. Kaikki kysymykset ovat valinnaisia.",
    river: "Joen nimi", river_ph: "Kiiminkijoki",

    /* ── Tab labels ── */
    tab_current: "Nykytilanne",
    tab_future: "Tulevaisuuden odotukset",

    /* ── Current Condition ── */
    cond_q: "Miten kuvailisit Kiiminkijokea juuri nyt?",
    partly: "Osittain jäässä", fully: "Kokonaan jäässä", noice: "Ei jäätä",
    further_info: "Lisätietoja",
    further_ph: "Lisätietoja…",
    cur_ice_q: "Mitä jäätyyppejä Kiiminkijoessa on tällä hetkellä? (voit valita useita)",
    leave_q: "Milloin arvioit jäiden lähtevän tänä vuonna?", leave_ph: "esim. huhtikuun loppu",
    uses_q: "Mihin käytät Kiiminkijoen jäätä nykyisin? (voit valita useita)",
    flood_q: "Miten Kiiminkijoen jääpatotulvat vaikuttavat elämääsi? (voit valita useita)",
    advice_q: "Mitä neuvoja antaisit nuoremmille sukupolville jokijäästä?",
    adv_caution: "Varoittava tarina (millainen?)", adv_hazard: "Vaarallisten jääolosuhteiden määrittely (miten?)", adv_thick: "Tarkista jään paksuus (milloin olosuhteet ovat turvallisia?)", adv_other: "Jokin muu", adv_nothing: "Ei mitään",

    /* ── Future Expectations ── */
    dur_q: "Miten kuvittelet Kiiminkijoen talvisen jääpeitteen keston tulevaisuudessa?",
    dur_longer: "Pidempi kuin nykyisin", dur_shorter: "Lyhyempi kuin nykyisin", dur_same: "Samanlainen kesto kuin nykyisin",
    fut_ice_q: "Mitä jäätyyppejä kuvittelet Kiiminkijoessa tulevaisuudessa? (voit valita useita)",
    fut_flood_q: "Miten luulet Kiiminkijoen jääpatotulvien vaikuttavan elämääsi tulevaisuudessa? (voit valita useita)",
    improve_q: "Miten jokijäätilannetta voitaisiin mielestäsi parantaa?",
    imp_no: "Ei tarvetta toimille", imp_yes: "Tarvitaan toimia", imp_cant: "En tiedä",

    /* ── Shared labels ── */
    fl_adapt: "Sopeutumistoimet (tulvaeste, sokkelisuojaus jne.)", fl_struct: "Rakenteelliset vauriot (rakennus, laituri jne.)", fl_env: "Ympäristövahingot (metsä, pelto, piha jne.)", fl_none: "Ei vaikutusta", fl_other: "Jokin muu",
    use_ski: "Hiihto", use_snow: "Moottorikelkkailu", use_fish: "Kalastus", use_skate: "Luistelu", use_cycle: "Pyöräily", use_road: "Jäätien käyttö", use_other: "Jokin muu", use_none: "Ei mihinkään",
    other: "Jokin muu", cant: "En osaa sanoa / Ei mitään",
    submit: "Lähetä", submitting: "Lähetetään…",
    done_title: "Kiitos!", done_sub: "Vastauksesi auttavat jokijään tutkimusta.", done_btn: "Takaisin kotiin",
    err: "Lähetys epäonnistui. Yritä uudelleen.",
  },
};

export default function QuestionnaireScreen({ apiUrl = "https://appapi.crowdice.fi", token, lang, onNavigate }) {
  const t = useT(lang);
  const q = Q[lang === "fi" ? "fi" : "en"];

  const [tab, setTab] = useState("current"); // "current" | "future"

  const [river, setRiver] = useState("Kiiminkijoki");
  // Current
  const [curCond, setCurCond] = useState(null);
  const [furtherInfo, setFurtherInfo] = useState("");
  const [curIce, setCurIce] = useState([]);
  const [iceLeave, setIceLeave] = useState("");
  const [curUses, setCurUses] = useState([]);
  const [curFlood, setCurFlood] = useState([]);
  const [advice, setAdvice] = useState([]);
  // Future
  const [futDur, setFutDur] = useState(null);
  const [futIce, setFutIce] = useState([]);
  const [futFlood, setFutFlood] = useState([]);
  const [improve, setImprove] = useState(null);

  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const toggle = (arr, set, v) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const submit = async () => {
    setSending(true); setError("");
    try {
      const body = {
        river_name: river,
        section: "current_future",
        // current condition
        cur_condition: curCond,
        cur_further_info: furtherInfo,
        cur_ice_types: JSON.stringify(curIce),
        ice_leave_date: iceLeave,
        cur_uses: JSON.stringify(curUses),
        cur_flood: JSON.stringify(curFlood),
        advice: JSON.stringify(advice),
        // future (legacy field names kept so the existing backend still stores these)
        duration: futDur,
        ice_types: JSON.stringify(futIce),
        flood_impact: JSON.stringify(futFlood),
        improvement: improve,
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

  // Ice-type selector with real photos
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
          style={[s.tab, tab === "current" && s.tabOn]}
          onPress={() => setTab("current")}
          activeOpacity={0.8}
        >
          <Ionicons name="snow-outline" size={18} color={tab === "current" ? C.blue : C.muted} />
          <Text style={[s.tabText, tab === "current" && s.tabTextOn]}>{q.tab_current}</Text>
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
        {/* ── Current Condition tab ── */}
        {tab === "current" && (
          <View style={[s.section, shadow]}>
            <Text style={s.label}>{q.cond_q}</Text>
            <View style={s.grid}>
              <Chip active={curCond === "partly"} label={q.partly} onPress={() => setCurCond("partly")} />
              <Chip active={curCond === "fully"} label={q.fully} onPress={() => setCurCond("fully")} />
              <Chip active={curCond === "noice"} label={q.noice} onPress={() => setCurCond("noice")} />
            </View>
            <Text style={[s.label, { marginTop: 14 }]}>{q.further_info}</Text>
            <View style={[s.input, shadow]}>
              <TextInput value={furtherInfo} onChangeText={setFurtherInfo} placeholder={q.further_ph} placeholderTextColor="#9CA3AF" style={s.inputText} multiline />
            </View>

            <Text style={s.label}>{q.cur_ice_q}</Text>
            <IceGrid selected={curIce} onToggle={(id) => toggle(curIce, setCurIce, id)} />

            <Text style={s.label}>{q.leave_q}</Text>
            <View style={[s.input, shadow]}>
              <Ionicons name="calendar-outline" size={18} color={C.muted} />
              <TextInput value={iceLeave} onChangeText={setIceLeave} placeholder={q.leave_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
            </View>

            <Text style={s.label}>{q.uses_q}</Text>
            <View style={s.grid}>
              {usesOpts.map(([v, lbl]) => <Chip key={v} active={curUses.includes(v)} label={lbl} onPress={() => toggle(curUses, setCurUses, v)} />)}
            </View>

            <Text style={s.label}>{q.flood_q}</Text>
            <View style={s.grid}>
              {floodOpts.map(([v, lbl]) => <Chip key={v} active={curFlood.includes(v)} label={lbl} onPress={() => toggle(curFlood, setCurFlood, v)} />)}
            </View>

            <Text style={s.label}>{q.advice_q}</Text>
            <View style={s.grid}>
              {adviceOpts.map(([v, lbl]) => <Chip key={v} active={advice.includes(v)} label={lbl} onPress={() => toggle(advice, setAdvice, v)} />)}
            </View>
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

            <Text style={s.label}>{q.fut_flood_q}</Text>
            <View style={s.grid}>
              {floodOpts.map(([v, lbl]) => <Chip key={v} active={futFlood.includes(v)} label={lbl} onPress={() => toggle(futFlood, setFutFlood, v)} />)}
            </View>

            <Text style={s.label}>{q.improve_q}</Text>
            <View style={s.grid}>
              <Chip active={improve === "no"} label={q.imp_no} onPress={() => setImprove("no")} />
              <Chip active={improve === "yes"} label={q.imp_yes} onPress={() => setImprove("yes")} />
              <Chip active={improve === "cant"} label={q.imp_cant} onPress={() => setImprove("cant")} />
            </View>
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
  root: { flex: 1, backgroundColor: C.bg },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: topPad, paddingBottom: 12, paddingHorizontal: 16, backgroundColor: "#FAFAFC" },
  back: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center", backgroundColor: "#EEF0F5" },
  title: { fontSize: 18, fontWeight: "700", color: C.blue },
  intro: { fontSize: 14, lineHeight: 21, color: C.body, marginBottom: 6 },
  label: { fontSize: 14, fontWeight: "600", color: C.text, marginTop: 20, marginBottom: 10 },
  input: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#fff", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12 },
  inputText: { flex: 1, fontSize: 15, color: C.text },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: { backgroundColor: "#fff", borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, borderWidth: 1.5, borderColor: C.line },
  chipOn: { backgroundColor: C.blue, borderColor: C.blue },
  chipText: { fontSize: 14, fontWeight: "600", color: C.text },

  /* ── Tab bar ── */
  tabBar: { flexDirection: "row", marginHorizontal: 16, marginTop: 16, backgroundColor: "#E5E7EB", borderRadius: 14, padding: 4 },
  tab: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 12, borderRadius: 12 },
  tabOn: { backgroundColor: "#fff", ...shadow },
  tabText: { fontSize: 13, fontWeight: "600", color: C.muted },
  tabTextOn: { color: C.blue },

  /* ── Section card ── */
  section: { backgroundColor: "#fff", borderRadius: 16, padding: 16, marginTop: 4 },

  /* ── Ice cards ── */
  iceCard: { backgroundColor: "#fff", borderRadius: 14, borderWidth: 1.5, borderColor: C.line, overflow: "hidden" },
  iceCardOn: { backgroundColor: C.blue, borderColor: C.blue },
  iceImg: { width: "100%", height: 120, backgroundColor: "#EEF2FF" },
  iceRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 12 },
  iceName: { fontSize: 15, fontWeight: "700", color: C.text },

  /* ── Bottom ── */
  submit: { height: 52, borderRadius: 14, backgroundColor: C.blue, alignItems: "center", justifyContent: "center", marginTop: 28 },
  submitText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  error: { color: "#c62828", marginTop: 16, textAlign: "center" },
  okCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: C.green, alignItems: "center", justifyContent: "center" },
  okTitle: { fontSize: 24, fontWeight: "800", color: C.text, marginTop: 24 },
  okSub: { fontSize: 15, lineHeight: 22, color: C.muted, textAlign: "center", marginTop: 10 },
  okBtn: { backgroundColor: C.blue, borderRadius: 14, paddingHorizontal: 32, height: 50, alignItems: "center", justifyContent: "center", marginTop: 30 },
  okBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
