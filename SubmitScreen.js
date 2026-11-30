import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, Alert, Platform, TextInput, ActivityIndicator, Modal, Linking, Dimensions } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { C, shadow, topPad } from "./theme";
import { useT } from "./i18n";

/* ─── Questionnaire ice types (used inside the survey sections, NOT the main
       observation ice-type picker at the top of step 2) ─── */
const Q_ICE_TYPES = [
  { id: "skim_ice",    icon: "remove",      en: "Skim ice",    fi: "Jääkalvo",     en_desc: "A thin, typically transparent sheet of ice that forms near riverbanks",       fi_desc: "Ohut, tyypillisesti läpinäkyvä jääkalvo, joka muodostuu rantojen lähelle" },
  { id: "border_ice",  icon: "git-branch",  en: "Border ice",  fi: "Rantajää",     en_desc: "Formed as cooling temperatures thermally thicken skim ice",        fi_desc: "Muodostuu jäähtymisen paksuuntaessa jääkalvoa" },
  { id: "frazil_ice",  icon: "sparkles",    en: "Frazil ice",  fi: "Suppojää",     en_desc: "Small ice crystals formed in turbulent, supercooled water (below 0°C)",      fi_desc: "Pieniä jääkiteitä turbulentissa, alijäähtyneessä vedessä (alle 0°C)" },
  { id: "pancake_ice", icon: "ellipse",     en: "Pancake ice", fi: "Lautasjää",    en_desc: "Larger pans of ice formed as slush solidifies under persistent freezing",        fi_desc: "Suurempia jäälauttoja, jotka muodostuvat sohjosta jatkuvassa pakkasessa" },
  { id: "other",       icon: "ellipsis-horizontal", en: "Something else", fi: "Jokin muu",   en_desc: "",                                          fi_desc: "" },
  { id: "none",        icon: "help-circle", en: "I can't specify / None", fi: "En osaa sanoa / Ei mitään", en_desc: "",                   fi_desc: "" },
];

// Real river-ice photos from the CrowdICE thesis (Appendix 3, photos: Knut Alfredsen, NTNU)
const ICE_IMG = {
  skim_ice: require("./assets/ice_skim.jpg"),
  border_ice: require("./assets/ice_border.jpg"),
  frazil_ice: require("./assets/ice_frazil.jpg"),
  pancake_ice: require("./assets/ice_pancake.jpg"),
};

const SV = {
  en: {
    /* ── Section headers ── */
    sec_current: "Current situation",
    sec_current_sub: "About the river ice right now.",
    sec_history: "River ice history",
    sec_history_sub: "About past winters and ice conditions.",
    sec_future: "Future expectations",
    sec_future_sub: "How you see river ice changing.",
    research: "Research questions (optional)",
    research_sub: "Help the study. Answer any you like, or skip.",

    /* ── Section 1: Current situation ── */
    condition_q: "How would you describe the river now?",
    partly: "Partially frozen", fully: "Entirely frozen", noice: "No ice",
    ice_types_q: "What river ice types are present currently?",
    leaves_q: "When do you expect the ice to leave this year?",
    leaves_ph: "e.g. late April",
    uses_q: "For what purposes do you use river ice nowadays?",
    use_ski: "Skiing", use_snow: "Snowmobiling", use_fish: "Fishing", use_skate: "Skating", use_cycle: "Cycling", use_road: "Ice road", use_other: "Something else", use_none: "Nothing",
    flood_q: "How does river ice flooding affect your life?",
    fl_adapt: "Adaptation measures", fl_struct: "Structural damage", fl_env: "Environmental damage", fl_none: "No effect", fl_other: "Something else",
    advice_q: "What advice for younger generations regarding river ice?",
    ad_caution: "A cautionary tale", ad_danger: "Hazardous ice conditions", ad_thick: "Checking ice thickness", ad_other: "Something else", ad_none: "Nothing",

    /* ── Section 2: History ── */
    hist_condition_q: "How would you describe the ice in the uploaded photo?",
    hist_ice_types_q: "What river ice types are on the uploaded photo?",
    hist_duration_q: "How would you describe the duration of winter ice cover in history?",
    dur_longer: "Longer than nowadays", dur_shorter: "Shorter than nowadays", dur_same: "Same as nowadays",
    hist_uses_q: "For what purposes have you used the river ice in the past?",
    hist_flood_q: "Has river ice flooding affected your life?",

    /* ── Section 3: Future ── */
    fut_duration_q: "How do you imagine the duration of winter ice cover in the future?",
    fut_ice_types_q: "What types of river ice would you imagine in future?",
    fut_flood_q: "How do you think ice jam flooding will affect your life in future?",
    improve_q: "In what ways can the situation with river ice be improved?",
    imp_none: "No need for action", imp_action: "Need for action", imp_dunno: "I don't know",
    imp_action_ph: "Describe what action is needed…",
  },
  fi: {
    /* ── Section headers ── */
    sec_current: "Nykytilanne",
    sec_current_sub: "Joen jäätilanne juuri nyt.",
    sec_history: "Jokijään historia",
    sec_history_sub: "Menneistä talvista ja jääolosuhteista.",
    sec_future: "Tulevaisuuden odotukset",
    sec_future_sub: "Miten näet jokijään muuttuvan.",
    research: "Tutkimuskysymykset (valinnainen)",
    research_sub: "Auta tutkimusta. Vastaa haluamiisi tai ohita.",

    /* ── Section 1: Current situation ── */
    condition_q: "Miten kuvailisit jokea juuri nyt?",
    partly: "Osittain jäässä", fully: "Kokonaan jäässä", noice: "Ei jäätä",
    ice_types_q: "Mitä jäätyyppejä joessa on tällä hetkellä?",
    leaves_q: "Milloin arvioit jäiden lähtevän tänä vuonna?",
    leaves_ph: "esim. huhtikuun loppu",
    uses_q: "Mihin käytät jokijäätä nykyisin?",
    use_ski: "Hiihto", use_snow: "Moottorikelkkailu", use_fish: "Kalastus", use_skate: "Luistelu", use_cycle: "Pyöräily", use_road: "Jäätie", use_other: "Jokin muu", use_none: "En mihinkään",
    flood_q: "Miten jääpatotulvat vaikuttavat elämääsi?",
    fl_adapt: "Sopeutumistoimet", fl_struct: "Rakenteelliset vauriot", fl_env: "Ympäristövahingot", fl_none: "Ei vaikutusta", fl_other: "Jokin muu",
    advice_q: "Mitä neuvoja antaisit nuoremmille sukupolville jokijäästä?",
    ad_caution: "Varoittava tarina", ad_danger: "Vaarallisten jääolosuhteiden tunnistus", ad_thick: "Jään paksuuden tarkistus", ad_other: "Jokin muu", ad_none: "Ei mitään",

    /* ── Section 2: History ── */
    hist_condition_q: "Miten kuvailisit jäätä ladatussa kuvassa?",
    hist_ice_types_q: "Mitä jäätyyppejä ladatussa kuvassa on?",
    hist_duration_q: "Miten kuvailisit talvisen jääpeitteen kestoa joen historiassa?",
    dur_longer: "Pidempi kuin nykyisin", dur_shorter: "Lyhyempi kuin nykyisin", dur_same: "Samanlainen kuin nykyisin",
    hist_uses_q: "Mihin olet käyttänyt jokijäätä aiemmin?",
    hist_flood_q: "Ovatko jääpatotulvat vaikuttaneet elämääsi?",

    /* ── Section 3: Future ── */
    fut_duration_q: "Miten kuvittelet talvisen jääpeitteen keston tulevaisuudessa?",
    fut_ice_types_q: "Mitä jäätyyppejä kuvittelet joessa tulevaisuudessa?",
    fut_flood_q: "Miten luulet jääpatotulvien vaikuttavan elämääsi tulevaisuudessa?",
    improve_q: "Miten jokijäätilannetta voitaisiin parantaa?",
    imp_none: "Ei tarvetta toimille", imp_action: "Tarvitaan toimia", imp_dunno: "En tiedä",
    imp_action_ph: "Kuvaile tarvittavia toimia…",
  },
};

const ICE_TYPES = ["skim_ice", "border_ice", "frazil_ice", "pancake_ice", "unknown"];
const ICE_ICON = { skim_ice: "remove", border_ice: "git-branch", frazil_ice: "sparkles", pancake_ice: "ellipse", unknown: "help-circle" };

function Progress({ step, labels }) {
  const icons = ["camera", "location", "create-outline", "cloud-upload"];
  return (
    <View style={s.progress}>
      <View style={s.progressLine} />
      {labels.map((lbl, i) => (
        <View key={i} style={s.pStep}>
          <View style={[s.pDot, i <= step && s.pDotOn]}>
            <Ionicons name={icons[i]} size={16} color={i <= step ? "#fff" : "#6B7280"} />
          </View>
          <Text style={[s.pLabel, i === step && { color: C.blue, fontWeight: "700" }]}>{lbl}</Text>
        </View>
      ))}
    </View>
  );
}

// Renders the ice-types guide text: a short line with no ending punctuation is a bold
// heading, everything else is a normal line.
function GuideBody({ text }) {
  const lines = (text || "").split("\n").map((l) => l.trim()).filter(Boolean);
  return (
    <>
      {lines.map((line, i) => {
        const heading = line.length < 70 && !/[.!?:,;]$/.test(line);
        return <Text key={i} style={heading ? s.gH : s.gP}>{line}</Text>;
      })}
    </>
  );
}

/* ─── Collapsible section header ─── */
function SectionHeader({ title, subtitle, open, onToggle }) {
  return (
    <TouchableOpacity style={s.secHeader} onPress={onToggle} activeOpacity={0.7}>
      <View style={{ flex: 1 }}>
        <Text style={s.secTitle}>{title}</Text>
        {subtitle ? <Text style={s.secSub}>{subtitle}</Text> : null}
      </View>
      <View style={s.secChevron}>
        <Ionicons name={open ? "chevron-up" : "chevron-down"} size={20} color={C.blue} />
      </View>
    </TouchableOpacity>
  );
}

/* ─── Ice type chip with icon and description ─── */
function IceTypeChip({ item, lang, selected, onPress }) {
  const label = lang === "fi" ? item.fi : item.en;
  const desc = lang === "fi" ? item.fi_desc : item.en_desc;
  const on = selected;
  return (
    <TouchableOpacity style={[s.iceTypeCard, on && s.iceTypeCardOn]} onPress={onPress} activeOpacity={0.85}>
      {ICE_IMG[item.id] ? <Image source={ICE_IMG[item.id]} style={s.iceTypeImg} resizeMode="cover" /> : null}
      <View style={s.iceTypeRow}>
        <View style={[s.iceTypeIcon, on && { backgroundColor: "rgba(255,255,255,0.25)" }]}>
          <Ionicons name={item.icon} size={18} color={on ? "#fff" : C.blue} />
        </View>
        <Text style={[s.iceTypeName, on && { color: "#fff" }]}>{label}</Text>
        {on && <Ionicons name="checkmark-circle" size={18} color="#fff" style={{ marginLeft: "auto" }} />}
      </View>
      {desc ? <Text style={[s.iceTypeDesc, on && { color: "rgba(255,255,255,0.85)" }]}>{desc}</Text> : null}
    </TouchableOpacity>
  );
}

export default function SubmitScreen({ apiUrl = "https://appapi.crowdice.fi", token, lang, onClose, onDone }) {
  const t = useT(lang);
  const STEP_LABELS = [t("step_photo"), t("step_location"), t("step_details"), t("step_submit")];
  const [step, setStep] = useState(0);
  const [photos, setPhotos] = useState([]);
  const [photoSource, setPhotoSource] = useState(null); // "camera" | "gallery"
  const [photoDate, setPhotoDate] = useState("");
  const [photoDateObj, setPhotoDateObj] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [coords, setCoords] = useState(null);
  const [locating, setLocating] = useState(false);
  const [manualLoc, setManualLoc] = useState("");
  const [river, setRiver] = useState("Kiiminkijoki");
  const [iceType, setIceType] = useState(null);
  const [notes, setNotes] = useState("");
  const [sending, setSending] = useState(false);
  const sv = SV[lang === "fi" ? "fi" : "en"];

  /* ── Collapsible section state ── */
  const [openSec, setOpenSec] = useState({ current: true, history: false, future: false });
  const toggleSec = (key) => setOpenSec((prev) => ({ ...prev, [key]: !prev[key] }));

  /* ── Section 1: Current situation ── */
  const [condition, setCondition] = useState(null);
  const [curIceTypes, setCurIceTypes] = useState([]);
  const [iceLeaves, setIceLeaves] = useState("");
  const [uses, setUses] = useState([]);
  const [floodImpact, setFloodImpact] = useState([]);
  const [advice, setAdvice] = useState([]);

  /* ── Section 2: History ── */
  const [histCondition, setHistCondition] = useState(null);
  const [histIceTypes, setHistIceTypes] = useState([]);
  const [histDuration, setHistDuration] = useState(null);
  const [histUses, setHistUses] = useState([]);
  const [histFlood, setHistFlood] = useState([]);

  /* ── Section 3: Future ── */
  const [futDuration, setFutDuration] = useState(null);
  const [futIceTypes, setFutIceTypes] = useState([]);
  const [futFlood, setFutFlood] = useState([]);
  const [improve, setImprove] = useState(null);
  const [improveText, setImproveText] = useState("");

  const toggleIn = (arr, setArr, v) => setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  // Ice types guide (shown in a popup so it does not interrupt the submission).
  const [guide, setGuide] = useState(null);
  const [showGuide, setShowGuide] = useState(false);
  useEffect(() => {
    fetch(apiUrl + "/blogs/ice-types-guide")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) setGuide(d.blog || d); })
      .catch(() => {});
  }, []);
  const guideTitle = lang === "fi" ? (guide && guide.title_fi) || "Jäätyypit" : (guide && guide.title_en) || "Ice types";
  const guideText = lang === "fi" ? (guide && guide.content_fi) : (guide && guide.content_en);

  // Load image result(s) into state as data URLs (base64) so they post like the web path.
  const useResult = (res, source) => {
    if (!res || res.canceled) return;
    const assets = res.assets || [];
    if (!assets.length) return;
    const uris = assets.map((a) => a.base64 ? `data:image/jpeg;base64,${a.base64}` : a.uri);
    setPhotos((prev) => [...prev, ...uris]);
    setPhotoSource(source || null);
    if (source !== "gallery") setPhotoDate("");
  };

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) { Alert.alert(t("permission_needed") || "Permission needed", t("camera_permission") || "Please allow camera access to take a photo.", [{ text: lang === "fi" ? "Peruuta" : "Cancel", style: "cancel" }, { text: lang === "fi" ? "Asetukset" : "Settings", onPress: () => Linking.openSettings() }]); return; }
    useResult(await ImagePicker.launchCameraAsync({ quality: 0.6, base64: true }), "camera");
  };

  const chooseFromGallery = async () => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.6, base64: true, allowsMultipleSelection: true });
      useResult(res, "gallery");
    } catch (e) {
      Alert.alert(t("permission_needed") || "Permission needed", t("photos_permission") || "Please allow photo access to choose a picture.", [{ text: lang === "fi" ? "Peruuta" : "Cancel", style: "cancel" }, { text: lang === "fi" ? "Asetukset" : "Settings", onPress: () => Linking.openSettings() }]);
    }
  };

  const pickPhoto = () => {
    if (Platform.OS === "web") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setPhotos([reader.result]);
        reader.readAsDataURL(file);
      };
      input.click();
      return;
    }
    Alert.alert(
      lang === "fi" ? "Lisää kuva" : "Add a photo",
      lang === "fi" ? "Ota uusi kuva tai valitse galleriasta." : "Take a new photo or choose one from your gallery.",
      [
        { text: lang === "fi" ? "Kamera" : "Camera", onPress: takePhoto },
        { text: lang === "fi" ? "Galleria" : "Gallery", onPress: chooseFromGallery },
        { text: lang === "fi" ? "Peruuta" : "Cancel", style: "cancel" },
      ]
    );
  };

  const getLocation = async () => {
    setLocating(true);
    try {
      if (Platform.OS === "web") {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (pos) => { setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }); setLocating(false); },
            () => { setLocating(false); },
            { enableHighAccuracy: true, timeout: 10000 }
          );
        } else { setLocating(false); }
        return;
      }
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLocating(false);
        Alert.alert(t("permission_needed") || "Permission needed", t("location_permission") || "Please allow location access to tag your observation.");
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      setLocating(false);
    } catch (e) {
      setLocating(false);
    }
  };

  const submit = async () => {
    setSending(true);
    try {
      const survey_data = JSON.stringify({
        current: { condition, ice_types: curIceTypes, ice_leaves: iceLeaves, uses, flood_impact: floodImpact, advice },
        history: { condition: histCondition, ice_types: histIceTypes, duration: histDuration, uses: histUses, flood_impact: histFlood },
        future: { duration: futDuration, ice_types: futIceTypes, flood_impact: futFlood, improve, improve_text: improveText },
      });
      const body = { ice_type: iceType, notes, latitude: coords?.lat ?? null, longitude: coords?.lng ?? null, location_description: manualLoc || null, river_name: river, photo_data: photos[0] || null, extra_photos: photos.slice(1), survey_data, photo_date: photoDate || null };
      const res = await fetch(apiUrl + "/observations", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
        body: JSON.stringify(body),
      });
      if (res.ok) { setSending(false); setStep(4); }
      else { setSending(false); Alert.alert("Error", t("could_not_send")); }
    } catch (e) { setSending(false); Alert.alert("Error", t("err_server")); }
  };

  const insets = useSafeAreaInsets();
  const canContinue =
    (step === 0 && photos.length > 0) ||
    (step === 1 && (!!coords || manualLoc.trim().length > 0)) ||
    (step === 2 && !!iceType) ||
    step === 3;

  const next = () => { if (step === 3) { submit(); return; } setStep((n) => Math.min(n + 1, 3)); };
  const back = () => (step === 0 ? onClose() : setStep((n) => n - 1));

  /* ─── Helper: render multi-select chips ─── */
  const MultiChips = ({ items, selected, onToggle }) => (
    <View style={s.iceGrid}>
      {items.map(([v, lbl]) => (
        <TouchableOpacity key={v} style={[s.iceChip, selected.includes(v) && s.iceChipOn]} onPress={() => onToggle(v)} activeOpacity={0.85}>
          <Text style={[s.iceChipText, selected.includes(v) && { color: "#fff" }]}>{lbl}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  /* ─── Helper: render single-select chips ─── */
  const SingleChips = ({ items, selected, onSelect }) => (
    <View style={s.iceGrid}>
      {items.map(([v, lbl]) => (
        <TouchableOpacity key={v} style={[s.iceChip, selected === v && s.iceChipOn]} onPress={() => onSelect(v)} activeOpacity={0.85}>
          <Text style={[s.iceChipText, selected === v && { color: "#fff" }]}>{lbl}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  /* ─── Helper: render ice type cards with descriptions ─── */
  const IceTypeCards = ({ selected, onToggle }) => (
    <View style={s.iceTypeGrid}>
      {Q_ICE_TYPES.map((item) => (
        <IceTypeChip key={item.id} item={item} lang={lang} selected={selected.includes(item.id)} onPress={() => onToggle(item.id)} />
      ))}
    </View>
  );

  /* ─── Shared option arrays ─── */
  const usesOpts = [["ski", sv.use_ski], ["snow", sv.use_snow], ["fish", sv.use_fish], ["skate", sv.use_skate], ["cycle", sv.use_cycle], ["road", sv.use_road], ["other", sv.use_other], ["none", sv.use_none]];
  const floodOpts = [["adapt", sv.fl_adapt], ["struct", sv.fl_struct], ["env", sv.fl_env], ["none", sv.fl_none], ["other", sv.fl_other]];
  const condOpts = [["partly", sv.partly], ["fully", sv.fully], ["noice", sv.noice]];
  const durOpts = [["longer", sv.dur_longer], ["shorter", sv.dur_shorter], ["same", sv.dur_same]];

  if (step === 4) {
    return (
      <View style={[s.root, { alignItems: "center", justifyContent: "center", padding: 30 }]}>
        <View style={s.successCircle}><Ionicons name="checkmark" size={48} color="#fff" /></View>
        <Text style={s.successTitle}>{t("observation_submitted")}</Text>
        <Text style={s.successSub}>{t("thanks_submit")}</Text>
        <TouchableOpacity style={s.doneBtn} onPress={() => (onDone ? onDone() : onClose())}>
          <Text style={s.doneText}>{t("back_home")}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={s.root}>
      <View style={s.topBar}>
        <TouchableOpacity onPress={back} hitSlop={10} style={s.iconBtn}>
          <Ionicons name={step === 0 ? "close" : "arrow-back"} size={22} color={C.text} />
        </TouchableOpacity>
        <Text style={s.title}>{t("new_observation")}</Text>
        <View style={{ width: 38 }} />
      </View>

      <Progress step={step} labels={STEP_LABELS} />

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 130 }}>
        {step === 0 && (
          <>
            <Text style={s.h}>{t("align_ice")}</Text>
            <View style={[s.card, shadow]}>
              {photos.length > 0 ? (
                <View>
                  <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} style={s.photoScroll}>
                    {photos.map((uri, i) => (
                      <View key={i} style={s.photoSlide}>
                        <Image source={{ uri }} style={s.preview} resizeMode="cover" />
                        <TouchableOpacity style={s.removeBtn} onPress={() => { setPhotos(photos.filter((_, j) => j !== i)); if (photos.length <= 1) setPhotoSource(null); }}>
                          <Ionicons name="close-circle" size={26} color="#EF4444" />
                        </TouchableOpacity>
                        <View style={s.photoBadge}><Text style={s.photoBadgeText}>{i + 1}/{photos.length}</Text></View>
                      </View>
                    ))}
                  </ScrollView>
                  <TouchableOpacity style={s.addMore} onPress={pickPhoto} activeOpacity={0.88}>
                    <Ionicons name="add-circle-outline" size={18} color={C.blue} />
                    <Text style={s.linkText}>{lang === "fi" ? "Lisää kuvia" : "Add more photos"}</Text>
                  </TouchableOpacity>
                  {photoSource === "gallery" && (
                    <View style={s.dateRow}>
                      <Ionicons name="calendar-outline" size={18} color={C.muted} />
                      <Text style={s.dateLabel}>{lang === "fi" ? "Milloin kuva on otettu?" : "When was the photo taken?"}</Text>
                      <TouchableOpacity
                        style={s.dateInput}
                        onPress={() => setShowDatePicker(true)}
                        activeOpacity={0.7}
                      >
                        <Text style={{ fontSize: 14, color: photoDate ? C.text : "#9CA3AF" }}>
                          {photoDate || (lang === "fi" ? "Valitse päivämäärä" : "Select date")}
                        </Text>
                        <Ionicons name="calendar" size={18} color={C.blue} />
                      </TouchableOpacity>
                      {showDatePicker && (
                        Platform.OS === "ios" ? (
                          <Modal transparent animationType="slide" onRequestClose={() => setShowDatePicker(false)}>
                            <View style={s.datePickerBackdrop}>
                              <View style={s.datePickerCard}>
                                <View style={s.datePickerHeader}>
                                  <Text style={{ fontSize: 16, fontWeight: "700", color: C.text }}>
                                    {lang === "fi" ? "Valitse päivämäärä" : "Select date"}
                                  </Text>
                                  <TouchableOpacity onPress={() => setShowDatePicker(false)} hitSlop={12}>
                                    <Text style={{ fontSize: 16, fontWeight: "700", color: C.blue }}>
                                      {lang === "fi" ? "Valmis" : "Done"}
                                    </Text>
                                  </TouchableOpacity>
                                </View>
                                <DateTimePicker
                                  value={photoDateObj}
                                  mode="date"
                                  display="spinner"
                                  maximumDate={new Date()}
                                  onChange={(event, selectedDate) => {
                                    if (selectedDate) {
                                      setPhotoDateObj(selectedDate);
                                      const d = selectedDate;
                                      const formatted = lang === "fi"
                                        ? `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`
                                        : `${d.getDate()} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]} ${d.getFullYear()}`;
                                      setPhotoDate(formatted);
                                    }
                                  }}
                                />
                              </View>
                            </View>
                          </Modal>
                        ) : (
                          <DateTimePicker
                            value={photoDateObj}
                            mode="date"
                            display="default"
                            maximumDate={new Date()}
                            onChange={(event, selectedDate) => {
                              setShowDatePicker(false);
                              if (event.type === "set" && selectedDate) {
                                setPhotoDateObj(selectedDate);
                                const d = selectedDate;
                                const formatted = lang === "fi"
                                  ? `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`
                                  : `${d.getDate()} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]} ${d.getFullYear()}`;
                                setPhotoDate(formatted);
                              }
                            }}
                          />
                        )
                      )}
                    </View>
                  )}
                </View>
              ) : (
                <View style={s.captureRow}>
                  <TouchableOpacity style={s.captureBtn} onPress={takePhoto} activeOpacity={0.88}>
                    <View style={s.camCircle}><Ionicons name="camera" size={28} color="#fff" /></View>
                    <Text style={s.captureText}>{lang === "fi" ? "Ota kuva" : "Capture"}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[s.captureBtn, s.uploadBtn]} onPress={chooseFromGallery} activeOpacity={0.88}>
                    <View style={[s.camCircle, { backgroundColor: "rgba(10,132,255,0.14)" }]}><Ionicons name="cloud-upload" size={26} color={C.blue} /></View>
                    <Text style={[s.captureText, { color: C.blue }]}>{lang === "fi" ? "Lataa galleriasta" : "Upload"}</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </>
        )}

        {step === 1 && (
          <>
            <Text style={s.h}>{t("where_taken")}</Text>
            <TouchableOpacity style={[s.locBtn, shadow]} onPress={getLocation} activeOpacity={0.88}>
              {locating ? <ActivityIndicator color={C.blue} /> : <Ionicons name="navigate" size={22} color={C.blue} />}
              <Text style={s.locBtnText}>{locating ? t("getting_location") : t("use_location")}</Text>
            </TouchableOpacity>
            {coords && (
              <View style={s.coordsBox}>
                <Ionicons name="checkmark-circle" size={18} color={C.green} />
                <Text style={s.coordsText}>{t("location_set")}: {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}</Text>
              </View>
            )}
            <Text style={s.label}>{t("river_name")}</Text>
            <View style={[s.input, shadow]}>
              <Ionicons name="water-outline" size={18} color={C.muted} />
              <TextInput value={river} onChangeText={setRiver} placeholder="Kiiminkijoki" placeholderTextColor="#9CA3AF" style={s.inputText} />
            </View>
            <Text style={s.label}>{t("describe_location")}</Text>
            <View style={[s.input, shadow]}>
              <Ionicons name="pin-outline" size={18} color={C.muted} />
              <TextInput value={manualLoc} onChangeText={setManualLoc} placeholder="..." placeholderTextColor="#9CA3AF" style={s.inputText} />
            </View>
          </>
        )}

        {step === 2 && (
          <>
            <Text style={s.h}>{t("what_see")}</Text>
            <TouchableOpacity style={s.helpLink} onPress={() => setShowGuide(true)} activeOpacity={0.7}>
              <Ionicons name="help-circle-outline" size={17} color={C.blue} />
              <Text style={s.helpLinkText}>{lang === "fi" ? "Etkö ole varma tyypistä? Katso opas" : "Not sure which type? See the guide"}</Text>
            </TouchableOpacity>
            <Text style={s.label}>{t("ice_condition")}</Text>
            <View style={s.iceGrid}>
              {ICE_TYPES.map((id) => (
                <TouchableOpacity key={id} style={[s.iceChip, iceType === id && s.iceChipOn]} onPress={() => setIceType(id)} activeOpacity={0.85}>
                  <Ionicons name={ICE_ICON[id]} size={20} color={iceType === id ? "#fff" : C.blue} />
                  <Text style={[s.iceChipText, iceType === id && { color: "#fff" }]}>{t(id)}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={s.label}>{t("notes_optional")}</Text>
            <View style={[s.input, s.inputTall, shadow]}>
              <TextInput value={notes} onChangeText={setNotes} placeholder={t("notes_ph")} placeholderTextColor="#9CA3AF" multiline numberOfLines={4} style={[s.inputText, { height: 100, textAlignVertical: "top" }]} />
            </View>

            {/* ═══════════════════════════════════════════════════
                RESEARCH QUESTIONNAIRE — 3 collapsible sections
                ═══════════════════════════════════════════════════ */}
            <View style={{ height: 1, backgroundColor: C.line, marginTop: 26, marginBottom: 2 }} />
            <Text style={[s.label, { fontSize: 15 }]}>{sv.research}</Text>
            <Text style={{ fontSize: 13, color: C.muted, marginTop: 2, marginBottom: 14 }}>{sv.research_sub}</Text>

            {/* ── SECTION 1: Current situation ── */}
            <SectionHeader title={sv.sec_current} subtitle={sv.sec_current_sub} open={openSec.current} onToggle={() => toggleSec("current")} />
            {openSec.current && (
              <View style={s.secBody}>
                <Text style={s.label}>{sv.condition_q}</Text>
                <SingleChips items={condOpts} selected={condition} onSelect={setCondition} />

                <Text style={s.label}>{sv.ice_types_q}</Text>
                <IceTypeCards selected={curIceTypes} onToggle={(v) => toggleIn(curIceTypes, setCurIceTypes, v)} />

                <Text style={s.label}>{sv.leaves_q}</Text>
                <View style={[s.input, shadow]}>
                  <Ionicons name="calendar-outline" size={18} color={C.muted} />
                  <TextInput value={iceLeaves} onChangeText={setIceLeaves} placeholder={sv.leaves_ph} placeholderTextColor="#9CA3AF" style={s.inputText} />
                </View>

                <Text style={s.label}>{sv.uses_q}</Text>
                <MultiChips items={usesOpts} selected={uses} onToggle={(v) => toggleIn(uses, setUses, v)} />

                <Text style={s.label}>{sv.flood_q}</Text>
                <MultiChips items={floodOpts} selected={floodImpact} onToggle={(v) => toggleIn(floodImpact, setFloodImpact, v)} />

                <Text style={s.label}>{sv.advice_q}</Text>
                <MultiChips items={[["caution", sv.ad_caution], ["danger", sv.ad_danger], ["thick", sv.ad_thick], ["other", sv.ad_other], ["none", sv.ad_none]]} selected={advice} onToggle={(v) => toggleIn(advice, setAdvice, v)} />
              </View>
            )}

            {/* ── SECTION 2: River ice history ── */}
            <SectionHeader title={sv.sec_history} subtitle={sv.sec_history_sub} open={openSec.history} onToggle={() => toggleSec("history")} />
            {openSec.history && (
              <View style={s.secBody}>
                <Text style={s.label}>{sv.hist_condition_q}</Text>
                <SingleChips items={condOpts} selected={histCondition} onSelect={setHistCondition} />

                <Text style={s.label}>{sv.hist_ice_types_q}</Text>
                <IceTypeCards selected={histIceTypes} onToggle={(v) => toggleIn(histIceTypes, setHistIceTypes, v)} />

                <Text style={s.label}>{sv.hist_duration_q}</Text>
                <SingleChips items={durOpts} selected={histDuration} onSelect={setHistDuration} />

                <Text style={s.label}>{sv.hist_uses_q}</Text>
                <MultiChips items={usesOpts} selected={histUses} onToggle={(v) => toggleIn(histUses, setHistUses, v)} />

                <Text style={s.label}>{sv.hist_flood_q}</Text>
                <MultiChips items={floodOpts} selected={histFlood} onToggle={(v) => toggleIn(histFlood, setHistFlood, v)} />
              </View>
            )}

            {/* ── SECTION 3: Future expectations ── */}
            <SectionHeader title={sv.sec_future} subtitle={sv.sec_future_sub} open={openSec.future} onToggle={() => toggleSec("future")} />
            {openSec.future && (
              <View style={s.secBody}>
                <Text style={s.label}>{sv.fut_duration_q}</Text>
                <SingleChips items={durOpts} selected={futDuration} onSelect={setFutDuration} />

                <Text style={s.label}>{sv.fut_ice_types_q}</Text>
                <IceTypeCards selected={futIceTypes} onToggle={(v) => toggleIn(futIceTypes, setFutIceTypes, v)} />

                <Text style={s.label}>{sv.fut_flood_q}</Text>
                <MultiChips items={floodOpts} selected={futFlood} onToggle={(v) => toggleIn(futFlood, setFutFlood, v)} />

                <Text style={s.label}>{sv.improve_q}</Text>
                <SingleChips items={[["none", sv.imp_none], ["action", sv.imp_action], ["dunno", sv.imp_dunno]]} selected={improve} onSelect={setImprove} />
                {improve === "action" && (
                  <View style={[s.input, s.inputTall, shadow, { marginTop: 10 }]}>
                    <TextInput value={improveText} onChangeText={setImproveText} placeholder={sv.imp_action_ph} placeholderTextColor="#9CA3AF" multiline numberOfLines={3} style={[s.inputText, { height: 80, textAlignVertical: "top" }]} />
                  </View>
                )}
              </View>
            )}
          </>
        )}

        {step === 3 && (
          <>
            <Text style={s.h}>{t("review_submit")}</Text>
            <View style={[s.card, shadow, { padding: 16 }]}>
              {photos.length > 0 && (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
                  {photos.map((uri, i) => <Image key={i} source={{ uri }} style={[s.reviewImg, photos.length > 1 && { width: 200, marginRight: 10 }]} resizeMode="cover" />)}
                </ScrollView>
              )}
              <ReviewRow icon="layers" label={t("ice_condition")} value={iceType ? t(iceType) : "-"} />
              <ReviewRow icon="water-outline" label={t("river_name")} value={river || "-"} />
              <ReviewRow icon="location-outline" label={t("step_location")} value={coords ? `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}` : (manualLoc || "-")} />
              {notes ? <ReviewRow icon="document-text-outline" label={t("message")} value={notes} /> : null}
            </View>
          </>
        )}
      </ScrollView>

      <View style={[s.footer, { paddingBottom: 16 + insets.bottom }]}>
        <TouchableOpacity style={[s.cont, !canContinue && s.contOff]} disabled={!canContinue || sending} onPress={next} activeOpacity={0.88}>
          {sending ? <ActivityIndicator color="#fff" /> : (
            <>
              <Text style={s.contText}>{step === 3 ? t("submit_observation") : t("continue")}</Text>
              <Ionicons name={step === 3 ? "cloud-upload" : "chevron-forward"} size={18} color="#fff" />
            </>
          )}
        </TouchableOpacity>
      </View>

      <Modal visible={showGuide} animationType="slide" transparent onRequestClose={() => setShowGuide(false)}>
        <View style={s.guideBackdrop}>
          <View style={s.guideCard}>
            <View style={s.guideHead}>
              <Text style={s.guideTitle}>{guideTitle}</Text>
              <TouchableOpacity onPress={() => setShowGuide(false)} hitSlop={12}>
                <Ionicons name="close" size={24} color={C.text} />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ maxHeight: 460 }} contentContainerStyle={{ paddingBottom: 8 }} showsVerticalScrollIndicator={false}>
              {guideText ? <GuideBody text={guideText} /> : <ActivityIndicator color={C.blue} style={{ marginTop: 20 }} />}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function ReviewRow({ icon, label, value }) {
  return (
    <View style={s.reviewRow}>
      <Ionicons name={icon} size={18} color={C.muted} />
      <Text style={s.reviewLabel}>{label}</Text>
      <Text style={s.reviewValue} numberOfLines={2}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: topPad, paddingBottom: 10, paddingHorizontal: 16, backgroundColor: "#FAFAFC" },
  iconBtn: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center", backgroundColor: "#EEF0F5" },
  title: { fontSize: 17, fontWeight: "700", color: C.text },
  progress: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 24, paddingTop: 16, paddingBottom: 6, backgroundColor: "#FAFAFC" },
  progressLine: { position: "absolute", left: 48, right: 48, top: 32, height: 2, backgroundColor: "#D1D5DB" },
  pStep: { alignItems: "center", width: 70 },
  pDot: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#E5E7EB", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#D1D5DB" },
  pDotOn: { backgroundColor: C.blue, borderColor: C.blue },
  pLabel: { fontSize: 11, color: C.muted, marginTop: 5, textAlign: "center" },
  h: { fontSize: 18, fontWeight: "600", color: C.text, textAlign: "center", marginVertical: 16 },
  card: { backgroundColor: "#fff", borderRadius: 18, padding: 14 },
  capture: { height: 190, borderRadius: 14, backgroundColor: C.blue, alignItems: "center", justifyContent: "center" },
  captureRow: { flexDirection: "row", gap: 12 },
  captureBtn: { flex: 1, height: 150, borderRadius: 14, backgroundColor: C.blue, alignItems: "center", justifyContent: "center" },
  uploadBtn: { backgroundColor: "#fff", borderWidth: 1.5, borderColor: C.blue },
  camCircle: { width: 58, height: 58, borderRadius: 29, backgroundColor: "rgba(255,255,255,0.28)", alignItems: "center", justifyContent: "center" },
  captureText: { color: "#fff", fontWeight: "700", fontSize: 15, marginTop: 12 },
  iceTypeImg: { width: "100%", height: 104, borderRadius: 10, marginBottom: 10, backgroundColor: "#EEF2FF" },
  linkText: { color: C.blue, fontWeight: "600", fontSize: 14 },
  preview: { width: "100%", height: 280, borderRadius: 14, backgroundColor: "#E5E7EB" },
  retake: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingTop: 14, paddingBottom: 4 },
  locBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, backgroundColor: "#fff", borderRadius: 14, height: 54, borderWidth: 1.5, borderColor: C.blue },
  locBtnText: { fontSize: 15, fontWeight: "700", color: C.blue },
  coordsBox: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#D1FAE5", borderRadius: 12, padding: 12, marginTop: 12 },
  coordsText: { fontSize: 13, color: "#065F46", fontWeight: "600" },
  label: { fontSize: 13, fontWeight: "600", color: C.text, marginTop: 20, marginBottom: 8 },
  helpLink: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, marginTop: -6, marginBottom: 2 },
  helpLinkText: { fontSize: 14, fontWeight: "600", color: C.blue },
  input: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#fff", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12 },
  inputTall: { alignItems: "flex-start", paddingTop: 12 },
  inputText: { flex: 1, fontSize: 15, color: C.text, outlineStyle: "none" },
  iceGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  iceChip: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#fff", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1.5, borderColor: C.line, width: "47%" },
  iceChipOn: { backgroundColor: C.blue, borderColor: C.blue },
  iceChipText: { fontSize: 13, fontWeight: "600", color: C.text },
  reviewImg: { width: "100%", height: 160, borderRadius: 12, marginBottom: 14, backgroundColor: "#E5E7EB" },
  reviewRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 11, borderTopWidth: 1, borderTopColor: C.line },
  reviewLabel: { fontSize: 13, color: C.muted, width: 110 },
  reviewValue: { flex: 1, fontSize: 14, fontWeight: "600", color: C.text },
  footer: { position: "absolute", left: 0, right: 0, bottom: 0, padding: 16, backgroundColor: "#FAFAFC", borderTopWidth: 1, borderTopColor: C.line },
  cont: { flexDirection: "row", gap: 6, height: 50, borderRadius: 14, backgroundColor: C.blue, alignItems: "center", justifyContent: "center" },
  contOff: { opacity: 0.45 },
  contText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  successCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: C.green, alignItems: "center", justifyContent: "center" },
  successTitle: { fontSize: 24, fontWeight: "800", color: C.text, marginTop: 24, textAlign: "center" },
  successSub: { fontSize: 15, lineHeight: 22, color: C.muted, textAlign: "center", marginTop: 10 },
  doneBtn: { backgroundColor: C.blue, borderRadius: 14, paddingHorizontal: 32, height: 50, alignItems: "center", justifyContent: "center", marginTop: 30 },
  doneText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  photoScroll: { borderRadius: 14, overflow: "hidden" },
  photoSlide: { position: "relative", width: Dimensions.get("window").width - 92 },
  removeBtn: { position: "absolute", top: 8, right: 8, backgroundColor: "#fff", borderRadius: 13 },
  photoBadge: { position: "absolute", bottom: 10, left: 10, backgroundColor: "rgba(0,0,0,0.55)", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 3 },
  photoBadgeText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  addMore: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingTop: 14, paddingBottom: 4 },
  dateRow: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 8, marginTop: 14, paddingTop: 14, borderTopWidth: 1, borderTopColor: C.line, paddingHorizontal: 4 },
  dateLabel: { fontSize: 13, fontWeight: "600", color: C.text },
  dateInput: { flex: 1, minWidth: 140, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#F3F4F6", borderRadius: 10, paddingHorizontal: 12, paddingVertical: 12 },
  datePickerBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  datePickerCard: { backgroundColor: "#fff", borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 20, paddingBottom: 28 },
  datePickerHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  guideBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  guideCard: { backgroundColor: "#fff", borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 20, paddingBottom: 28 },
  guideHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  guideTitle: { fontSize: 20, fontWeight: "800", color: C.text },
  gH: { fontSize: 16, fontWeight: "700", color: C.text, marginTop: 14, marginBottom: 3 },
  gP: { fontSize: 15, lineHeight: 22, color: C.body },

  /* ── Collapsible section styles ── */
  secHeader: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 14, padding: 14, marginTop: 12, borderWidth: 1.5, borderColor: C.line },
  secTitle: { fontSize: 15, fontWeight: "700", color: C.text },
  secSub: { fontSize: 12, color: C.muted, marginTop: 2 },
  secChevron: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#EEF2FF", alignItems: "center", justifyContent: "center" },
  secBody: { backgroundColor: "#FAFAFC", borderRadius: 14, padding: 14, marginTop: 4, borderWidth: 1, borderColor: C.line },

  /* ── Ice type card styles (questionnaire) ── */
  iceTypeGrid: { gap: 10 },
  iceTypeCard: { flexDirection: "column", backgroundColor: "#fff", borderRadius: 14, padding: 14, borderWidth: 1.5, borderColor: C.line },
  iceTypeCardOn: { backgroundColor: C.blue, borderColor: C.blue },
  iceTypeRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  iceTypeIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: "#EEF2FF", alignItems: "center", justifyContent: "center" },
  iceTypeName: { fontSize: 14, fontWeight: "700", color: C.text },
  iceTypeDesc: { fontSize: 12, color: C.muted, marginTop: 4, marginLeft: 44 },
});
