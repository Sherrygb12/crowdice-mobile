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
    sec_current: "Current condition", sec_current_sub: "The river ice right now",
    sec_future: "Future expectations", sec_future_sub: "How you see river ice ahead",
    cond_q: "How would you describe the river now?",
    partly: "Partially frozen", fully: "Entirely frozen", noice: "No ice",
    cur_ice_q: "What river ice types are present currently? (choose any)",
    leave_q: "When do you expect the ice to leave this year?", leave_ph: "e.g. late April",
    uses_q: "What do you use the river ice for nowadays? (choose any)",
    flood_q: "How does river ice flooding affect your life? (choose any)",
    advice_q: "What advice would you give younger generations about river ice?",
    adv_caution: "A cautionary tale", adv_hazard: "Defining hazardous conditions", adv_thick: "Check the ice thickness", adv_nothing: "Nothing",
    dur_q: "How do you see the duration of river ice cover in the future?",
    dur_longer: "Longer than today", dur_shorter: "Shorter than today", dur_same: "Same as today",
    fut_ice_q: "What ice types do you expect in the future? (choose any)",
    fut_flood_q: "How will ice-jam floods affect your life in the future? (choose any)",
    improve_q: "Can the river ice situation be improved?",
    imp_no: "No action needed", imp_yes: "Need for action", imp_cant: "I don't know",
    fl_adapt: "Adaptation measures", fl_struct: "Structural damage", fl_env: "Environmental damage", fl_none: "No effect", fl_other: "Something else",
    use_ski: "Skiing", use_snow: "Snowmobiling", use_fish: "Fishing", use_skate: "Skating", use_cycle: "Cycling", use_road: "Ice road", use_other: "Something else", use_none: "Nothing",
    other: "Something else", cant: "Can't specify / None",
    submit: "Submit", submitting: "Submitting",
    done_title: "Thank you!", done_sub: "Your answers help the river ice research.", done_btn: "Back to Home",
    err: "Could not submit. Please try again.",
  },
  fi: {
    title: "Pikakysely",
    intro: "Vastaa jompaankumpaan tai molempiin osioihin. Kaikki kysymykset ovat valinnaisia.",
    river: "Joen nimi", river_ph: "Kiiminkijoki",
    sec_current: "Nykytilanne", sec_current_sub: "Jokijää juuri nyt",
    sec_future: "Tulevaisuuden odotukset", sec_future_sub: "Miten näet jokijään tulevaisuudessa",
    cond_q: "Miten kuvailisit jokea juuri nyt?",
    partly: "Osittain jäässä", fully: "Kokonaan jäässä", noice: "Ei jäätä",
    cur_ice_q: "Mitä jäätyyppejä joessa on nyt? (valitse useita)",
    leave_q: "Milloin arvioit jään lähtevän tänä vuonna?", leave_ph: "esim. huhtikuun loppu",
    uses_q: "Mihin käytät jokijäätä nykyään? (valitse useita)",
    flood_q: "Miten jokijään tulvat vaikuttavat elämääsi? (valitse useita)",
    advice_q: "Mitä neuvoisit nuoremmille sukupolville jokijäästä?",
    adv_caution: "Varoittava tarina", adv_hazard: "Vaarallisten olojen määrittely", adv_thick: "Tarkista jään paksuus", adv_nothing: "Ei mitään",
    dur_q: "Miten näet jokijään keston tulevaisuudessa?",
    dur_longer: "Pidempi kuin nyt", dur_shorter: "Lyhyempi kuin nyt", dur_same: "Sama kuin nyt",
    fut_ice_q: "Mitä jäätyyppejä odotat tulevaisuudessa? (valitse useita)",
    fut_flood_q: "Miten jääpatotulvat vaikuttavat tulevaisuudessa? (valitse useita)",
    improve_q: "Voidaanko jokijään tilannetta parantaa?",
    imp_no: "Ei toimia tarvita", imp_yes: "Toimia tarvitaan", imp_cant: "En tiedä",
    fl_adapt: "Sopeutumistoimet", fl_struct: "Rakenteelliset vauriot", fl_env: "Ympäristövahingot", fl_none: "Ei vaikutusta", fl_other: "Jokin muu",
    use_ski: "Hiihto", use_snow: "Moottorikelkkailu", use_fish: "Kalastus", use_skate: "Luistelu", use_cycle: "Pyöräily", use_road: "Jäätie", use_other: "Jokin muu", use_none: "Ei mihinkään",
    other: "Jokin muu", cant: "En osaa sanoa / Ei mitään",
    submit: "Lähetä", submitting: "Lähetetään",
    done_title: "Kiitos!", done_sub: "Vastauksesi auttavat jokijään tutkimusta.", done_btn: "Takaisin kotiin",
    err: "Lähetys epäonnistui. Yritä uudelleen.",
  },
};

export default function QuestionnaireScreen({ apiUrl = "https://appapi.crowdice.fi", token, lang, onNavigate }) {
  const t = useT(lang);
  const q = Q[lang === "fi" ? "fi" : "en"];

  const [openCur, setOpenCur] = useState(true);
  const [openFut, setOpenFut] = useState(false);

  const [river, setRiver] = useState("Kiiminkijoki");
  // Current
  const [curCond, setCurCond] = useState(null);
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

  const iceLabel = (id) => (id === "other" ? q.other : id === "none" ? q.cant : t(id));

  const submit = async () => {
    setSending(true); setError("");
    try {
      const body = {
        river_name: river,
        section: "current_future",
        // current condition
        cur_condition: curCond,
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

  const Section = ({ icon, title, sub, open, onToggle, children }) => (
    <View style={[s.section, shadow]}>
      <TouchableOpacity style={s.secHead} onPress={onToggle} activeOpacity={0.8}>
        <View style={s.secIcon}><Ionicons name={icon} size={20} color="#fff" /></View>
        <View style={{ flex: 1 }}>
          <Text style={s.secTitle}>{title}</Text>
          <Text style={s.secSub}>{sub}</Text>
        </View>
        <Ionicons name={open ? "chevron-up" : "chevron-down"} size={22} color={C.muted} />
      </TouchableOpacity>
      {open && <View style={s.secBody}>{children}</View>}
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
  const adviceOpts = [["caution", q.adv_caution], ["hazard", q.adv_hazard], ["thick", q.adv_thick], ["other", q.use_other], ["nothing", q.adv_nothing]];

  return (
    <View style={s.root}>
      <View style={s.topBar}>
        <TouchableOpacity onPress={() => onNavigate("home")} hitSlop={10} style={s.back}><Ionicons name="arrow-back" size={22} color={C.text} /></TouchableOpacity>
        <Text style={s.title}>{q.title}</Text>
        <View style={{ width: 38 }} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 150 }} showsVerticalScrollIndicator={false}>
        <Text style={s.intro}>{q.intro}</Text>

        <Text style={s.label}>{q.river}</Text>
        <View style={[s.input, shadow]}>
          <Ionicons name="water-outline" size={18} color={C.muted} />
          <TextInput value={river} onChangeText={setRiver} placeholder={q.river_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
        </View>

        {/* ── Section 1: Current condition ── */}
        <Section icon="snow-outline" title={q.sec_current} sub={q.sec_current_sub} open={openCur} onToggle={() => setOpenCur((o) => !o)}>
          <Text style={s.label}>{q.cond_q}</Text>
          <View style={s.grid}>
            <Chip active={curCond === "partly"} label={q.partly} onPress={() => setCurCond("partly")} />
            <Chip active={curCond === "fully"} label={q.fully} onPress={() => setCurCond("fully")} />
            <Chip active={curCond === "noice"} label={q.noice} onPress={() => setCurCond("noice")} />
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
        </Section>

        {/* ── Section 2: Future expectations ── */}
        <Section icon="trending-up-outline" title={q.sec_future} sub={q.sec_future_sub} open={openFut} onToggle={() => setOpenFut((o) => !o)}>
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
        </Section>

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
  section: { backgroundColor: "#fff", borderRadius: 16, marginTop: 18, overflow: "hidden" },
  secHead: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16 },
  secIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: C.blue, alignItems: "center", justifyContent: "center" },
  secTitle: { fontSize: 16, fontWeight: "700", color: C.text },
  secSub: { fontSize: 12, color: C.muted, marginTop: 2 },
  secBody: { paddingHorizontal: 16, paddingBottom: 18, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.line },
  iceCard: { backgroundColor: "#fff", borderRadius: 14, borderWidth: 1.5, borderColor: C.line, overflow: "hidden" },
  iceCardOn: { backgroundColor: C.blue, borderColor: C.blue },
  iceImg: { width: "100%", height: 120, backgroundColor: "#EEF2FF" },
  iceRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 12 },
  iceName: { fontSize: 15, fontWeight: "700", color: C.text },
  submit: { height: 52, borderRadius: 14, backgroundColor: C.blue, alignItems: "center", justifyContent: "center", marginTop: 28 },
  submitText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  error: { color: "#c62828", marginTop: 16, textAlign: "center" },
  okCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: C.green, alignItems: "center", justifyContent: "center" },
  okTitle: { fontSize: 24, fontWeight: "800", color: C.text, marginTop: 24 },
  okSub: { fontSize: 15, lineHeight: 22, color: C.muted, textAlign: "center", marginTop: 10 },
  okBtn: { backgroundColor: C.blue, borderRadius: 14, paddingHorizontal: 32, height: 50, alignItems: "center", justifyContent: "center", marginTop: 30 },
  okBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
