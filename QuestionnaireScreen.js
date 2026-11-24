import React, { useState, useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LanguageContext } from "./LanguageContext";

/* ── assets ──────────────────────────────────────────────── */
const ICE_IMG = {
  skim: require("./assets/ice_skim.jpg"),
  border: require("./assets/ice_border.jpg"),
  frazil: require("./assets/ice_frazil.jpg"),
  pancake: require("./assets/ice_pancake.jpg"),
};

/* ── config ──────────────────────────────────────────────── */
const apiUrl = "https://appapi.crowdice.fi";
const W = Dimensions.get("window").width;

/* ── bilingual labels ────────────────────────────────────── */
const Q = {
  /* — Tab labels — */
  tabCurrent: { en: "Current Observations", fi: "Nykyiset havainnot" },
  tabFuture: { en: "Future Expectations", fi: "Tulevaisuuden odotukset" },

  /* — Current observations — */
  riverCondition: {
    en: "What is the current river condition?",
    fi: "Mikä on joen nykyinen tila?",
  },
  condPartly: { en: "Partly covered by ice", fi: "Osittain jään peitossa" },
  condFully: { en: "Fully covered by ice", fi: "Kokonaan jään peitossa" },
  condNoIce: { en: "No ice", fi: "Ei jäätä" },
  condFurtherInfo: {
    en: "Further information about condition",
    fi: "Lisätietoja tilanteesta",
  },

  iceTypes: {
    en: "Which ice types do you currently observe?",
    fi: "Mitä jäätyyppejä havaitset tällä hetkellä?",
  },
  iceSkim: { en: "Skim ice", fi: "Jääkalvo" },
  iceBorder: { en: "Border ice", fi: "Rantajää" },
  iceFrazil: { en: "Frazil ice", fi: "Suppojää" },
  icePancake: { en: "Pancake ice", fi: "Lautasjää" },

  currentUses: {
    en: "How is the river currently used?",
    fi: "Miten jokea käytetään tällä hetkellä?",
  },
  useFishing: { en: "Fishing", fi: "Kalastus" },
  useRecreation: { en: "Recreation / walking", fi: "Virkistys / kävely" },
  useTransport: { en: "Transport / crossing", fi: "Kuljetus / ylitys" },
  useNone: { en: "Not used currently", fi: "Ei käytössä tällä hetkellä" },

  floodImpact: {
    en: "Have you observed any flooding or high water?",
    fi: "Oletko havainnut tulvimista tai korkeaa vettä?",
  },
  floodYes: { en: "Yes", fi: "Kyllä" },
  floodNo: { en: "No", fi: "Ei" },
  floodDetails: {
    en: "Describe the flooding situation",
    fi: "Kuvaile tulvatilannetta",
  },

  iceLeaveDate: {
    en: "When did the ice leave the river (if observed)?",
    fi: "Milloin jäät lähtivät joesta (jos havaittu)?",
  },
  iceLeaveNotYet: { en: "Not yet", fi: "Ei vielä" },

  additionalInfo: {
    en: "Any additional observations or comments?",
    fi: "Muita havaintoja tai kommentteja?",
  },

  /* — Future expectations — */
  durationOutlook: {
    en: "How do you expect the ice season duration to change?",
    fi: "Miten odotat jääkauden keston muuttuvan?",
  },
  durShorter: { en: "Getting shorter", fi: "Lyhenee" },
  durSame: { en: "About the same", fi: "Pysyy samana" },
  durLonger: { en: "Getting longer", fi: "Pitenee" },
  durUnsure: { en: "Not sure", fi: "En osaa sanoa" },

  expectedIceTypes: {
    en: "Which ice types do you expect in the future?",
    fi: "Mitä jäätyyppejä odotat tulevaisuudessa?",
  },

  futureFlood: {
    en: "Do you expect ice-related flooding to change?",
    fi: "Odotatko jäätulvien muuttuvan?",
  },
  floodMore: {
    en: "More flooding expected",
    fi: "Enemmän tulvia odotettavissa",
  },
  floodSame: { en: "About the same", fi: "Pysyy samana" },
  floodLess: {
    en: "Less flooding expected",
    fi: "Vähemmän tulvia odotettavissa",
  },
  floodUnsureF: { en: "Not sure", fi: "En osaa sanoa" },

  improvement: {
    en: "Can the river ice situation be improved? How?",
    fi: "Voiko jokijäätilannetta parantaa? Miten?",
  },

  advice: {
    en: "What advice would you give to others about river ice?",
    fi: "Mitä neuvoja antaisit muille jokijäästä?",
  },

  /* — Buttons — */
  submit: { en: "Submit", fi: "Lähetä" },
  submitting: { en: "Submitting…", fi: "Lähetetään…" },
  successTitle: { en: "Thank you!", fi: "Kiitos!" },
  successMsg: {
    en: "Your responses have been submitted successfully.",
    fi: "Vastauksesi on lähetetty onnistuneesti.",
  },
  errorTitle: { en: "Error", fi: "Virhe" },
  errorMsg: {
    en: "Could not submit. Please try again.",
    fi: "Lähetys epäonnistui. Yritä uudelleen.",
  },
};

/** Shorthand: pick the right language string */
const t = (obj, lang) => obj[lang] || obj.en;

/* ── reusable components ─────────────────────────────────── */

/** Tab bar */
function TabBar({ tabs, active, onPress, lang }) {
  return (
    <View style={s.tabBar}>
      {tabs.map((tab) => {
        const isActive = tab.key === active;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[s.tab, isActive && s.tabActive]}
            onPress={() => onPress(tab.key)}
            activeOpacity={0.7}
          >
            <Text style={[s.tabText, isActive && s.tabTextActive]}>
              {t(tab.label, lang)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

/** Radio group */
function RadioGroup({ options, selected, onSelect, lang }) {
  return (
    <View style={s.radioGroup}>
      {options.map((opt) => (
        <TouchableOpacity
          key={opt.value}
          style={s.radioRow}
          onPress={() => onSelect(opt.value)}
          activeOpacity={0.7}
        >
          <View style={[s.radio, selected === opt.value && s.radioSelected]}>
            {selected === opt.value && <View style={s.radioDot} />}
          </View>
          <Text style={s.radioLabel}>{t(opt.label, lang)}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

/** Checkbox group (multi-select) */
function CheckGroup({ options, selected, onToggle, lang }) {
  return (
    <View style={s.radioGroup}>
      {options.map((opt) => {
        const checked = selected.includes(opt.value);
        return (
          <TouchableOpacity
            key={opt.value}
            style={s.radioRow}
            onPress={() => onToggle(opt.value)}
            activeOpacity={0.7}
          >
            <View style={[s.checkbox, checked && s.checkboxChecked]}>
              {checked && (
                <Ionicons name="checkmark" size={14} color="#fff" />
              )}
            </View>
            <Text style={s.radioLabel}>{t(opt.label, lang)}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

/** Ice type grid with photos */
function IceGrid({ selected, onToggle, lang }) {
  const types = [
    { key: "skim", label: Q.iceSkim, img: ICE_IMG.skim },
    { key: "border", label: Q.iceBorder, img: ICE_IMG.border },
    { key: "frazil", label: Q.iceFrazil, img: ICE_IMG.frazil },
    { key: "pancake", label: Q.icePancake, img: ICE_IMG.pancake },
  ];

  return (
    <View style={s.iceGrid}>
      {types.map((ice) => {
        const on = selected.includes(ice.key);
        return (
          <TouchableOpacity
            key={ice.key}
            style={[s.iceCell, on && s.iceCellOn]}
            onPress={() => onToggle(ice.key)}
            activeOpacity={0.7}
          >
            <Image source={ice.img} style={s.iceImg} resizeMode="cover" />
            <Text style={[s.iceLabel, on && s.iceLabelOn]}>
              {t(ice.label, lang)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

/** Question wrapper */
function QBlock({ label, lang, children }) {
  return (
    <View style={s.qBlock}>
      <Text style={s.qLabel}>{t(label, lang)}</Text>
      {children}
    </View>
  );
}

/* ── main screen ─────────────────────────────────────────── */

export default function QuestionnaireScreen({ navigation }) {
  const { language } = useContext(LanguageContext);
  const lang = language || "en";

  /* tab state */
  const [activeTab, setActiveTab] = useState("current");

  /* current observations state */
  const [riverCond, setRiverCond] = useState(null);
  const [condInfo, setCondInfo] = useState("");
  const [iceTypes, setIceTypes] = useState([]);
  const [currentUses, setCurrentUses] = useState([]);
  const [floodObs, setFloodObs] = useState(null);
  const [floodDetails, setFloodDetails] = useState("");
  const [iceLeave, setIceLeave] = useState(null);
  const [iceLeaveDate, setIceLeaveDate] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");

  /* future expectations state */
  const [duration, setDuration] = useState(null);
  const [futureIce, setFutureIce] = useState([]);
  const [futureFlood, setFutureFlood] = useState(null);
  const [improvement, setImprovement] = useState("");
  const [advice, setAdvice] = useState("");

  const [submitting, setSubmitting] = useState(false);

  /* helpers */
  const toggleList = (list, setList, val) => {
    setList(
      list.includes(val) ? list.filter((v) => v !== val) : [...list, val]
    );
  };

  /* submit */
  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const payload = {
        // current observations
        river_condition: riverCond,
        condition_further_info: condInfo,
        ice_types: iceTypes,
        current_uses: currentUses,
        flood_observed: floodObs,
        flood_details: floodDetails,
        ice_leave: iceLeave,
        ice_leave_date: iceLeaveDate,
        additional_info: additionalInfo,
        // future expectations
        duration_outlook: duration,
        expected_ice_types: futureIce,
        future_flood: futureFlood,
        improvement,
        advice,
        // meta
        language: lang,
        submitted_at: new Date().toISOString(),
      };

      const res = await fetch(apiUrl + "/future-survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("HTTP " + res.status);

      Alert.alert(t(Q.successTitle, lang), t(Q.successMsg, lang));
      navigation.goBack();
    } catch (e) {
      console.warn("Survey submit error:", e);
      Alert.alert(t(Q.errorTitle, lang), t(Q.errorMsg, lang));
    } finally {
      setSubmitting(false);
    }
  };

  /* ── tab definitions ── */
  const TABS = [
    { key: "current", label: Q.tabCurrent },
    { key: "future", label: Q.tabFuture },
  ];

  return (
    <ScrollView style={s.root} contentContainerStyle={s.pad}>
      <TabBar tabs={TABS} active={activeTab} onPress={setActiveTab} lang={lang} />

      {/* ═══ CURRENT OBSERVATIONS TAB ═══ */}
      {activeTab === "current" && (
        <View>
          {/* River condition */}
          <QBlock label={Q.riverCondition} lang={lang}>
            <RadioGroup
              options={[
                { value: "partly", label: Q.condPartly },
                { value: "fully", label: Q.condFully },
                { value: "noice", label: Q.condNoIce },
              ]}
              selected={riverCond}
              onSelect={setRiverCond}
              lang={lang}
            />
            <TextInput
              style={s.input}
              placeholder={t(Q.condFurtherInfo, lang)}
              value={condInfo}
              onChangeText={setCondInfo}
              multiline
            />
          </QBlock>

          {/* Ice types with photos */}
          <QBlock label={Q.iceTypes} lang={lang}>
            <IceGrid
              selected={iceTypes}
              onToggle={(k) => toggleList(iceTypes, setIceTypes, k)}
              lang={lang}
            />
          </QBlock>

          {/* Current uses */}
          <QBlock label={Q.currentUses} lang={lang}>
            <CheckGroup
              options={[
                { value: "fishing", label: Q.useFishing },
                { value: "recreation", label: Q.useRecreation },
                { value: "transport", label: Q.useTransport },
                { value: "none", label: Q.useNone },
              ]}
              selected={currentUses}
              onToggle={(v) => toggleList(currentUses, setCurrentUses, v)}
              lang={lang}
            />
          </QBlock>

          {/* Flooding observation */}
          <QBlock label={Q.floodImpact} lang={lang}>
            <RadioGroup
              options={[
                { value: "yes", label: Q.floodYes },
                { value: "no", label: Q.floodNo },
              ]}
              selected={floodObs}
              onSelect={setFloodObs}
              lang={lang}
            />
            {floodObs === "yes" && (
              <TextInput
                style={s.input}
                placeholder={t(Q.floodDetails, lang)}
                value={floodDetails}
                onChangeText={setFloodDetails}
                multiline
              />
            )}
          </QBlock>

          {/* Ice leave date */}
          <QBlock label={Q.iceLeaveDate} lang={lang}>
            <RadioGroup
              options={[{ value: "not_yet", label: Q.iceLeaveNotYet }]}
              selected={iceLeave}
              onSelect={setIceLeave}
              lang={lang}
            />
            {iceLeave !== "not_yet" && (
              <TextInput
                style={s.input}
                placeholder="YYYY-MM-DD"
                value={iceLeaveDate}
                onChangeText={(text) => {
                  setIceLeave("date");
                  setIceLeaveDate(text);
                }}
              />
            )}
          </QBlock>

          {/* Additional info */}
          <QBlock label={Q.additionalInfo} lang={lang}>
            <TextInput
              style={[s.input, s.inputTall]}
              value={additionalInfo}
              onChangeText={setAdditionalInfo}
              multiline
              textAlignVertical="top"
            />
          </QBlock>
        </View>
      )}

      {/* ═══ FUTURE EXPECTATIONS TAB ═══ */}
      {activeTab === "future" && (
        <View>
          {/* Duration outlook */}
          <QBlock label={Q.durationOutlook} lang={lang}>
            <RadioGroup
              options={[
                { value: "shorter", label: Q.durShorter },
                { value: "same", label: Q.durSame },
                { value: "longer", label: Q.durLonger },
                { value: "unsure", label: Q.durUnsure },
              ]}
              selected={duration}
              onSelect={setDuration}
              lang={lang}
            />
          </QBlock>

          {/* Expected ice types */}
          <QBlock label={Q.expectedIceTypes} lang={lang}>
            <IceGrid
              selected={futureIce}
              onToggle={(k) => toggleList(futureIce, setFutureIce, k)}
              lang={lang}
            />
          </QBlock>

          {/* Future flood expectations */}
          <QBlock label={Q.futureFlood} lang={lang}>
            <RadioGroup
              options={[
                { value: "more", label: Q.floodMore },
                { value: "same", label: Q.floodSame },
                { value: "less", label: Q.floodLess },
                { value: "unsure", label: Q.floodUnsureF },
              ]}
              selected={futureFlood}
              onSelect={setFutureFlood}
              lang={lang}
            />
          </QBlock>

          {/* Improvement */}
          <QBlock label={Q.improvement} lang={lang}>
            <TextInput
              style={[s.input, s.inputTall]}
              value={improvement}
              onChangeText={setImprovement}
              multiline
              textAlignVertical="top"
            />
          </QBlock>

          {/* Advice */}
          <QBlock label={Q.advice} lang={lang}>
            <TextInput
              style={[s.input, s.inputTall]}
              value={advice}
              onChangeText={setAdvice}
              multiline
              textAlignVertical="top"
            />
          </QBlock>
        </View>
      )}

      {/* ═══ SUBMIT ═══ */}
      <TouchableOpacity
        style={[s.submitBtn, submitting && s.submitBtnDisabled]}
        onPress={handleSubmit}
        disabled={submitting}
        activeOpacity={0.8}
      >
        <Ionicons
          name="send"
          size={18}
          color="#fff"
          style={{ marginRight: 8 }}
        />
        <Text style={s.submitText}>
          {t(submitting ? Q.submitting : Q.submit, lang)}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ── styles ───────────────────────────────────────────────── */
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7FA" },
  pad: { padding: 16, paddingBottom: 40 },

  /* tabs */
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#E8EDF2",
    borderRadius: 10,
    padding: 3,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  tabActive: {
    backgroundColor: "#FFFFFF",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
  },
  tabText: { fontSize: 13, fontWeight: "500", color: "#666" },
  tabTextActive: { color: "#1A73E8", fontWeight: "600" },

  /* question blocks */
  qBlock: { marginBottom: 20 },
  qLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },

  /* radio */
  radioGroup: { marginTop: 4 },
  radioRow: { flexDirection: "row", alignItems: "center", paddingVertical: 6 },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#AAA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  radioSelected: { borderColor: "#1A73E8" },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#1A73E8",
  },
  radioLabel: { fontSize: 14, color: "#333", flex: 1 },

  /* checkbox */
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#AAA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  checkboxChecked: { backgroundColor: "#1A73E8", borderColor: "#1A73E8" },

  /* ice grid */
  iceGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 4,
    gap: 8,
  },
  iceCell: {
    width: (W - 48) / 2,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    overflow: "hidden",
    backgroundColor: "#FFF",
  },
  iceCellOn: { borderColor: "#1A73E8" },
  iceImg: { width: "100%", height: 80 },
  iceLabel: {
    textAlign: "center",
    paddingVertical: 6,
    fontSize: 13,
    color: "#333",
  },
  iceLabelOn: { color: "#1A73E8", fontWeight: "600" },

  /* inputs */
  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    backgroundColor: "#FFF",
    marginTop: 8,
  },
  inputTall: { minHeight: 80 },

  /* submit */
  submitBtn: {
    flexDirection: "row",
    backgroundColor: "#1A73E8",
    borderRadius: 10,
    paddingVertical: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
  submitBtnDisabled: { opacity: 0.6 },
  submitText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
});
