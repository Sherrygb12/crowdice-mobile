import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Modal, Image, Alert, Linking } from "react-native";
import { useT } from "./i18n";
import RegionPicker, { REGIONS } from "./RegionPicker";
import { Ionicons } from "@expo/vector-icons";

const API_URL = "https://appapi.crowdice.fi";

const emailValid = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export default function AuthScreen({ onLogin, lang, onLangChange }) {
  const t = useT(lang);
  const GENDERS = lang === "fi" ? ["En halua kertoa", "Nainen", "Mies", "Muu"] : ["Prefer not to say", "Female", "Male", "Other"];
  const AGE_GROUPS = ["Prefer not to say", "Under 18", "18-24", "25-34", "35-44", "45-54", "55-64", "65+"];

  const [tab, setTab] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirm, setConfirm] = useState("");
  const [region, setRegion] = useState("Oulu");
  const [regionPicker, setRegionPicker] = useState(false);
  const [gender, setGender] = useState(GENDERS[0]);
  const [ageGroup, setAgeGroup] = useState(AGE_GROUPS[0]);
  const [profession, setProfession] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showConsent, setShowConsent] = useState(false);
  const [regStep, setRegStep] = useState(1);

  const [fieldErr, setFieldErr] = useState({ name: "", email: "", password: "", confirm: "" });
  const setFE = (k, v) => setFieldErr((prev) => ({ ...prev, [k]: v }));

  const passwordError = (p) => {
    if (p.length < 8) return t("err_pw_short");
    if (!/[A-Z]/.test(p)) return t("err_pw_caps");
    return "";
  };

  const blurName = () => setFE("name", name.trim() ? "" : t("err_name"));
  const blurEmail = () => setFE("email", !email ? t("err_email_empty") : emailValid(email) ? "" : t("err_email_invalid"));
  const blurPassword = () => {
    setFE("password", !password ? t("err_pw_empty") : passwordError(password));
    if (confirm) setFE("confirm", confirm === password ? "" : t("err_pw_match"));
  };
  const blurConfirm = () => setFE("confirm", confirm === password ? "" : t("err_pw_match"));

  async function signIn() {
    setError(""); setLoading(true);
    try {
      const res = await fetch(API_URL + "/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Login failed");
      else { onLogin(data.token, data.user); }
    } catch (e) { setError(t("err_server")); }
    setLoading(false);
  }

  function attemptRegister() {
    setError("");
    const errs = {
      name: name.trim() ? "" : t("err_name"),
      email: !email ? t("err_email_empty") : emailValid(email) ? "" : t("err_email_invalid"),
      password: !password ? t("err_pw_empty") : passwordError(password),
      confirm: confirm === password ? "" : t("err_pw_match"),
    };
    setFieldErr(errs);
    if (errs.name || errs.email || errs.password || errs.confirm) return;
    setShowConsent(true);
  }

  function continueToStep2() {
    setError("");
    const errs = {
      name: name.trim() ? "" : t("err_name"),
      email: !email ? t("err_email_empty") : emailValid(email) ? "" : t("err_email_invalid"),
      password: !password ? t("err_pw_empty") : passwordError(password),
      confirm: confirm === password ? "" : t("err_pw_match"),
    };
    setFieldErr(errs);
    if (errs.name || errs.email || errs.password || errs.confirm) return;
    setRegStep(2);
  }

  const skipAndRegister = () => { setGender(GENDERS[0]); setAgeGroup(AGE_GROUPS[0]); setProfession(""); attemptRegister(); };

  async function acceptAndRegister() {
    setShowConsent(false); setLoading(true);
    try {
      const res = await fetch(API_URL + "/auth/register", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, username: name, password, gender, ageGroup, profession, region, consent: true, consentAt: new Date().toISOString() }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Registration failed");
      else {
        const loginRes = await fetch(API_URL + "/auth/login", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const loginData = await loginRes.json();
        onLogin(loginData.token, loginData.user);
      }
    } catch (e) { setError(t("err_server")); }
    setLoading(false);
  }

  const doForgot = async () => {
    if (!email || !emailValid(email)) {
      Alert.alert(t("forgot_password"), lang === "fi" ? "Syötä ensin sähköpostiosoitteesi yllä olevaan kenttään." : "Please enter your email address in the field above first.");
      return;
    }
    try {
      await fetch(API_URL + "/auth/forgot", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    } catch (e) {}
    Alert.alert(t("forgot_password"), lang === "fi" ? ("Jos tällä sähköpostilla on tili, lähetimme palautuslinkin osoitteeseen " + email + ". Tarkista postilaatikkosi (ja roskaposti).") : ("If an account exists for " + email + ", we've sent a password reset link. Check your inbox (and spam)."));
  };

  const switchTab = (tb) => { setTab(tb); setError(""); setRegStep(1); setFieldErr({ name: "", email: "", password: "", confirm: "" }); };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.authScroll}>
        <View style={styles.topRow}>
          <View style={styles.logoRow}>
            <Image source={require("./assets/crowdice-logo.png")} style={styles.logoImg} resizeMode="contain" />
            <Text style={styles.logoText}>CrowdICE</Text>
          </View>
          <View style={styles.langGroup}>
            {["en", "fi"].map((l) => (
              <TouchableOpacity key={l} onPress={() => onLangChange(l)} style={[styles.langBtn, lang === l && styles.langOn]}>
                <Text style={[styles.langText, lang === l && { color: "#fff" }]}>{l.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.tabs}>
          <TouchableOpacity style={[styles.tab, tab === "signin" && styles.tabActive]} onPress={() => switchTab("signin")}>
            <Text style={[styles.tabText, tab === "signin" && styles.tabTextActive]}>{t("sign_in")}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, tab === "register" && styles.tabActive]} onPress={() => switchTab("register")}>
            <Text style={[styles.tabText, tab === "register" && styles.tabTextActive]}>{t("create_account")}</Text>
          </TouchableOpacity>
        </View>

        {tab === "signin" ? (
          <>
            <Text style={styles.heading}>{t("welcome_back")}</Text>
            <Text style={styles.subheading}>{t("signin_sub")}</Text>
            <View style={styles.card}>
              <Text style={styles.label}>{t("email_address")}</Text>
              <TextInput style={styles.input} placeholder="email@example.com" placeholderTextColor="#9aa5b1"
                value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
              <Text style={styles.label}>{t("password")}</Text>
              <TextInput style={styles.input} placeholder={t("password")} placeholderTextColor="#9aa5b1"
                value={password} onChangeText={setPassword} secureTextEntry />
              <TouchableOpacity onPress={doForgot}>
                <Text style={styles.forgot}>{t("forgot_password")}</Text>
              </TouchableOpacity>
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <TouchableOpacity style={styles.primaryBtn} onPress={signIn} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryBtnText}>{t("sign_in")}</Text>}
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.heading}>{t("join_mission")}</Text>
            <Text style={styles.subheading}>{t("register_sub")}</Text>
            <View style={styles.card}>
              {regStep === 1 && (
              <>
              <Text style={styles.label}>{t("full_name")}</Text>
              <TextInput style={[styles.input, fieldErr.name && styles.inputErr]} placeholder={t("your_name")} placeholderTextColor="#9aa5b1"
                value={name} onChangeText={setName} onBlur={blurName} />
              {fieldErr.name ? <Text style={styles.fieldError}>{fieldErr.name}</Text> : null}

              <Text style={styles.label}>{t("email_address")}</Text>
              <TextInput style={[styles.input, fieldErr.email && styles.inputErr]} placeholder="email@example.com" placeholderTextColor="#9aa5b1"
                value={email} onChangeText={setEmail} onBlur={blurEmail} autoCapitalize="none" keyboardType="email-address" />
              {fieldErr.email ? <Text style={styles.fieldError}>{fieldErr.email}</Text> : null}

              <Text style={styles.label}>{t("password")}</Text>
              <TextInput style={[styles.input, fieldErr.password && styles.inputErr]} placeholder={t("password")} placeholderTextColor="#9aa5b1"
                value={password} onChangeText={setPassword} onBlur={blurPassword} secureTextEntry />
              {fieldErr.password ? <Text style={styles.fieldError}>{fieldErr.password}</Text> : <Text style={styles.hint}>{t("pw_hint")}</Text>}

              <Text style={styles.label}>{t("confirm")}</Text>
              <TextInput style={[styles.input, fieldErr.confirm && styles.inputErr]} placeholder={t("confirm_password")} placeholderTextColor="#9aa5b1"
                value={confirm} onChangeText={setConfirm} onBlur={blurConfirm} secureTextEntry />
              {fieldErr.confirm ? <Text style={styles.fieldError}>{fieldErr.confirm}</Text> : null}

              <TouchableOpacity style={styles.primaryBtn} onPress={continueToStep2} disabled={loading}>
                <Text style={styles.primaryBtnText}>{t("continue")}</Text>
              </TouchableOpacity>
              </>
              )}

              {regStep === 2 && (
              <>
              <Text style={styles.label}>{t("region")}</Text>
              <TouchableOpacity style={styles.regionBtn} onPress={() => setRegionPicker(true)} activeOpacity={0.8}>
                <Ionicons name="location-outline" size={18} color="#718096" />
                <Text style={styles.regionText}>{region}</Text>
                <Ionicons name="chevron-down" size={18} color="#718096" />
              </TouchableOpacity>

              <View style={styles.optionalHeader}>
                <Text style={styles.optionalTitle}>{t("optional_research")}</Text>
                <Text style={styles.optionalSub}>{t("optional_skip")}</Text>
              </View>

              <Text style={styles.label}>{t("gender")}</Text>
              <View style={styles.chipRow}>
                {GENDERS.map((g) => (
                  <TouchableOpacity key={g} style={[styles.chip, gender === g && styles.chipActive]} onPress={() => setGender(g)}>
                    <Text style={[styles.chipText, gender === g && styles.chipTextActive]}>{g}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>{t("age_group")}</Text>
              <View style={styles.chipRow}>
                {AGE_GROUPS.map((a) => (
                  <TouchableOpacity key={a} style={[styles.chip, ageGroup === a && styles.chipActive]} onPress={() => setAgeGroup(a)}>
                    <Text style={[styles.chipText, ageGroup === a && styles.chipTextActive]}>{a}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>{t("profession")}</Text>
              <TextInput style={styles.input} placeholder={t("profession_ph")} placeholderTextColor="#9aa5b1" value={profession} onChangeText={setProfession} />

              {error ? <Text style={styles.error}>{error}</Text> : null}
              <TouchableOpacity style={styles.primaryBtn} onPress={attemptRegister} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryBtnText}>{t("create_account")}</Text>}
              </TouchableOpacity>
              <TouchableOpacity style={styles.skipBtn} onPress={skipAndRegister} disabled={loading}>
                <Text style={styles.skipText}>{lang === "fi" ? "Ohita" : "Skip for now"}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.backLink} onPress={() => setRegStep(1)}>
                <Ionicons name="arrow-back" size={16} color="#718096" />
                <Text style={styles.backLinkText}>{t("back")}</Text>
              </TouchableOpacity>
              </>
              )}
            </View>
          </>
        )}

        <Text style={styles.footer}>© 2026 CrowdICE, University of Oulu HEM group</Text>
      </ScrollView>

      <RegionPicker visible={regionPicker} value={region} lang={lang} onSelect={setRegion} onClose={() => setRegionPicker(false)} />

      <Modal visible={showConsent} transparent animationType="slide" onRequestClose={() => setShowConsent(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalIcon}><Ionicons name="shield-checkmark" size={26} color={BLUE} /></View>
            <Text style={styles.modalTitle}>{t("consent_title")}</Text>
            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator>
              {/* --- Introduction --- */}
              <Text style={styles.modalP}>{lang === "fi"
                ? "CrowdICE-työkalu on suunniteltu auttamaan vapaaehtoisia tarkkailijoita tallentamaan jokijäähän liittyviä tietoja. Tällaiset tiedot auttavat arvioimaan katastrofien, kuten tulvien, riskejä, ymmärtämään muutoksia ajan myötä ja käsittelemään monia muita tieteellisiä kysymyksiä. Sovelluksen keräämää dataa käytetään Oulun yliopiston tutkimukseen. Käyttämällä tätä sovellusta autat edistämään ymmärrystämme jokijään muodostumisesta ja ilmastonmuutoksen vaikutuksista jokijään prosesseihin. Samalla annat myös tietoa, joka auttaa tutkimusyhteisöä edistämään jokijääprosessien ymmärtämistä."
                : "The CrowdICE tool is designed to help volunteer observers record information related to river ice. Such information helps assess risks from disasters like floods, understand change over time, and address many other scientific questions. The data collected by this app are used for research at the University of Oulu. By using this app, you are contributing to our understanding of river ice formation and the effects of climate change on river-ice processes."}</Text>

              {/* --- What Do I Do? --- */}
              <Text style={styles.modalH}>{lang === "fi" ? "Mitä teen?" : "What Do I Do?"}</Text>
              <Text style={styles.modalP}>{lang === "fi"
                ? "CrowdICE opastaa jokijään tunnistamisessa ja dokumentoinnissa. Jo pelkkä kuvien ottaminen on arvokasta, koska tutkijoilta ja tiedemiehiltä saattaa puuttua havaintoja tietyiltä alueilta."
                : "CrowdICE guides you through documenting and identifying river ice. Even just taking photos is valuable since researchers and scientists may lack observations for certain areas."}</Text>

              {/* --- When to Observe? --- */}
              <Text style={styles.modalH}>{lang === "fi" ? "Milloin tarkkailla?" : "When to Observe?"}</Text>
              <Text style={styles.modalP}>{lang === "fi"
                ? "Vaikka havainnot milloin tahansa ovat arvokkaita, on parempi tehdä havaintoja päivänvalossa. Tämä auttaa valokuvien tulkinnassa."
                : "Although observations at any time are valuable, it is preferable to take observations during daylight. This helps with the interpretation of your photos."}</Text>

              {/* --- Safety --- */}
              <Text style={styles.modalH}>{lang === "fi" ? "Turvallisuus" : "Safety"}</Text>
              <Text style={styles.modalP}>{lang === "fi"
                ? "1) CrowdICE kannustaa tekemään tieteellisiä mittauksia, jotka auttavat luonnehtimaan aluetta, jolla olet. Näitä mittauksia tehtäessä on noudatettava varovaisuutta - pysy turvassa.\n\n2) Ennen kuin aloitat, tutustu ympäristöösi ja kerää tietoja aina turvallisessa paikassa ja turvallisella tavalla. Älä ota kuvia ulkona, jos olet ympäristössä, joka ei ole turvallinen (esim. ukkonen, salama jne.)\n\n3) Noudata aina sen alueen lakia, jolla teet mittauksia. Älä ota kuvia yksityisellä alueella ilman lupaa, jos se on lainvastaista, äläkä riko kotirauhaa.\n\n4) Vältä sellaisten kuvien ottamista, joissa näkyy ihmisiä.\n\n5) Ole varovainen laitteesi kanssa - älä ota kuvaa tavalla, joka saattaa aiheuttaa riskin laiteen vahingoittumiselle (esimerkiksi laitteen putoaminen).\n\n6) Älä yritä ottaa valokuvia tai tehdä mittauksia ajoneuvon käytön aikana."
                : "1) CrowdICE encourages you to make scientific measurements which help characterize the area you are in. When making these measurements, use caution - stay safe.\n\n2) Before you begin, familiarize yourself with your environment and always collect data in a safe location and a safe manner. Do not take pictures outside if there are currently issues in your environment that are unsafe (e.g., thunder, lightning etc.)\n\n3) Always follow the law of the area in which you are making measurements. Do not take pictures on private land without permission where it is unlawful to do so, and do not trespass.\n\n4) Avoid taking pictures with people in the field of view.\n\n5) Be careful with your device - do not take a picture in a way that you risk damaging your device such as by dropping it.\n\n6) Do not attempt to take photographs or measurements while operating a vehicle."}</Text>

              {/* --- Communication --- */}
              <Text style={styles.modalH}>{lang === "fi" ? "Viestintä" : "Communication"}</Text>
              <Text style={styles.modalP}>{lang === "fi"
                ? "CrowdICE voi käyttää sähköpostiosoitettasi ottaakseen sinuun yhteyttä ja kysyäkseen sinulta ladatun valokuvan julkaisuluvan tutkimusjulkaisutarkoituksiin."
                : "CrowdICE may use your email address to contact you to take your permission to publish your uploaded photo and name for research publication purposes."}</Text>

              {/* --- Data Handling and Management --- */}
              <Text style={styles.modalH}>{lang === "fi" ? "Tietojen käsittely ja hallinta" : "Data Handling and Management"}</Text>
              <Text style={styles.modalP}>{lang === "fi"
                ? "Lataamalla kuvia tähän sovellukseen vahvistan, että minulla on oikeudet kaikkiin kuviin ja annan Oulun yliopistolle luvan käyttää näitä kuvia tieteellisiin- ja tutkimusjulkaisuihin sekä viestintään.\n\nLisäksi vahvistan, että kuvat, kuvatekstit ja niihin liittyvät kenttämuistiinpanot EIVÄT sisällä seuraavia:\n• sopimatonta tai loukkaavaa kielenkäyttöä\n• tunnistettavia henkilöitä, lapsia tai sopimattomia/loukkaavia kuvia\n\nYmmärrän, että CrowdICE-sovellukseen lähetettävä mittausdata sisältää kyseisen mittauksen sijainnin. Sijaintitiedot sekä mittaustiedot ja valokuvat tallennetaan CrowdICE-tietokantaan. Oulun yliopiston CrowdICE-tietokantaa käyttävä tieteilijä, tutkija tai henkilö antaa tunnusta koko CrowdICE-ohjelmalle tarpeen mukaan. Yksityiskohtaiset käyttäjätiedot (esimerkiksi sähköpostiosoitteesi) ovat suojattuja, eikä niitä näytetä verkkosivustolla."
                : "By uploading pictures using this app, I confirm that I have rights to all images, and I permit the University of Oulu to use these images for scientific and research publication and communication.\n\nIn addition, I confirm that the images, captions, and associated field notes do NOT contain the following:\n• inappropriate or offensive language\n• identifiable people, children, or inappropriate/offensive images\n\nI understand the measurement data that is sent to CrowdICE includes the location of that measurement. The location information, along with measurement data and photos, are stored in the CrowdICE database. Any scientist, researcher, or person utilizing the CrowdICE database from the University of Oulu shall credit the CrowdICE program collectively as appropriate. Detailed user information (for example your email address) is protected and is not displayed on the website."}</Text>

              <TouchableOpacity onPress={() => Linking.openURL("https://appapi.crowdice.fi/privacy")}>
                <Text style={styles.modalLink}>{lang === "fi" ? "Laajennettu tietosuojailmoitus on saatavilla täällä" : "Extended Privacy Notice is available here"}</Text>
              </TouchableOpacity>

              {/* --- Checkbox acknowledgment --- */}
              <Text style={[styles.modalP, { fontWeight: "600", marginTop: 12 }]}>{lang === "fi"
                ? "☑ Olen lukenut tietosuojailmoituksen ja hyväksyn sen"
                : "☑ I have read the Privacy Notice and accept it"}</Text>
            </ScrollView>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.declineBtn} onPress={() => setShowConsent(false)}>
                <Text style={styles.declineText}>{t("decline")}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.acceptBtn} onPress={acceptAndRegister}>
                <Text style={styles.primaryBtnText}>{t("accept_continue")}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const BLUE = "#1877f2";
const styles = StyleSheet.create({
  logoImg: { width: 40, height: 40, borderRadius: 10, marginRight: 8 },
  skipBtn: { alignItems: "center", paddingVertical: 12, marginTop: 4 },
  skipText: { color: "#718096", fontSize: 14, fontWeight: "600" },
  backLink: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 6 },
  backLinkText: { color: "#718096", fontSize: 14, fontWeight: "600" },
  screen: { flex: 1, backgroundColor: "#f1f2f6" },
  authScroll: { padding: 20, paddingTop: 50 },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  logoRow: { flexDirection: "row", alignItems: "center" },
  logoBox: { width: 36, height: 36, borderRadius: 9, backgroundColor: BLUE, alignItems: "center", justifyContent: "center", marginRight: 8 },
  logoIcon: { color: "#fff", fontSize: 20 },
  logoText: { fontSize: 22, fontWeight: "700", color: BLUE },
  langGroup: { flexDirection: "row", gap: 6 },
  langBtn: { paddingHorizontal: 12, height: 32, borderRadius: 16, borderWidth: 1, borderColor: "#e2e8f0", alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  langOn: { backgroundColor: BLUE, borderColor: BLUE },
  langText: { fontSize: 12, fontWeight: "700", color: "#4a5568" },
  tabs: { flexDirection: "row", marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center", borderRadius: 24 },
  tabActive: { backgroundColor: BLUE },
  tabText: { fontSize: 15, color: "#4a5568", fontWeight: "600" },
  tabTextActive: { color: "#fff" },
  heading: { fontSize: 30, fontWeight: "800", color: "#1a202c" },
  subheading: { fontSize: 15, color: "#718096", marginTop: 4, marginBottom: 18 },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 20 },
  label: { fontSize: 13, fontWeight: "600", color: "#2d3748", marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: "#f1f2f6", borderRadius: 10, padding: 14, fontSize: 15, color: "#1a202c", justifyContent: "center", borderWidth: 1.5, borderColor: "transparent" },
  inputErr: { borderColor: "#e53e3e", backgroundColor: "#fff5f5" },
  fieldError: { color: "#c62828", fontSize: 12, marginTop: 5 },
  hint: { color: "#a0aec0", fontSize: 12, marginTop: 5 },
  regionBtn: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#f1f2f6", borderRadius: 10, padding: 14 },
  regionText: { flex: 1, fontSize: 15, color: "#1a202c" },
  forgot: { color: BLUE, textAlign: "center", marginTop: 16, fontSize: 14, fontWeight: "500" },
  primaryBtn: { backgroundColor: BLUE, borderRadius: 10, padding: 16, alignItems: "center", marginTop: 16 },
  primaryBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  optionalHeader: { marginTop: 20, marginBottom: 4, borderTopWidth: 1, borderTopColor: "#edf0f4", paddingTop: 16 },
  optionalTitle: { fontSize: 14, fontWeight: "700", color: "#2d3748" },
  optionalSub: { fontSize: 12, color: "#a0aec0", marginTop: 2 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 4 },
  chip: { backgroundColor: "#f1f2f6", borderRadius: 20, paddingVertical: 8, paddingHorizontal: 14, marginRight: 8, marginBottom: 8 },
  chipActive: { backgroundColor: BLUE },
  chipText: { fontSize: 13, color: "#4a5568" },
  chipTextActive: { color: "#fff", fontWeight: "600" },
  error: { color: "#c62828", marginTop: 12, textAlign: "center" },
  footer: { textAlign: "center", color: "#a0aec0", fontSize: 12, marginTop: 20 },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.55)", justifyContent: "center", alignItems: "center", padding: 20 },
  modalCard: { backgroundColor: "#fff", borderRadius: 20, padding: 24, maxHeight: "82%", width: "100%", maxWidth: 420 },
  modalTitle: { fontSize: 20, fontWeight: "800", color: "#1a202c", marginBottom: 14, textAlign: "center" },
  modalIcon: { width: 52, height: 52, borderRadius: 26, backgroundColor: "#EAF1FE", alignItems: "center", justifyContent: "center", alignSelf: "center", marginBottom: 12 },
  modalH: { fontSize: 13, fontWeight: "700", color: "#2d3748", marginTop: 12, marginBottom: 4 },
  modalBody: { marginBottom: 16 },
  modalPlaceholder: { fontSize: 12, color: "#c05621", backgroundColor: "#fffaf0", padding: 8, borderRadius: 6, marginBottom: 12, fontStyle: "italic" },
  modalP: { fontSize: 13, color: "#4a5568", lineHeight: 19, marginBottom: 8 },
  modalLink: { color: BLUE, fontSize: 13, fontWeight: "700", marginTop: 8, marginBottom: 4, textDecorationLine: "underline" },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  declineBtn: { flex: 1, backgroundColor: "#edf0f4", borderRadius: 10, padding: 14, alignItems: "center", marginRight: 8 },
  declineText: { color: "#4a5568", fontSize: 16, fontWeight: "600" },
  acceptBtn: { flex: 2, backgroundColor: BLUE, borderRadius: 10, padding: 14, alignItems: "center", marginLeft: 8 },
});
