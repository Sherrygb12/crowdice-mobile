import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { C, shadow, topPad } from "./theme";
import AppHeader from "./AppHeader";
import BottomNav from "./BottomNav";
import { useT } from "./i18n";
import { iceLabel, fmtDate } from "./obsUtils";
import { WebView } from "react-native-webview";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const API_URL = "https://appapi.crowdice.fi";

// Sensor pins stay placeholder until a sensor-location endpoint exists.
const SENSOR_PINS = [
  { id: "s1", lat: 65.138, lng: 25.79 }, { id: "s2", lat: 65.112, lng: 25.82 },
];

function buildHtml(active, data) {
  const layers = [];
  if (active.observations) data.observations.forEach((p) => layers.push({ ...p, color: "#0A84FF" }));
  if (active.cameras) data.cameras.forEach((p) => layers.push({ ...p, color: "#7C3AED" }));
  if (active.sensors) data.sensors.forEach((p) => layers.push({ ...p, color: "#0891B2" }));
  const markers = JSON.stringify(layers).replace(/</g, "\\u003c");
  return `<!DOCTYPE html><html><head>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<style>html,body,#map{height:100%;margin:0;padding:0}
.pin{border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3)}
.leaflet-popup-content{margin:10px 12px}</style>
</head><body><div id="map"></div><script>
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
var map=L.map('map',{zoomControl:false}).setView([65.128,25.80],12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(map);
L.control.zoom({position:'bottomleft'}).addTo(map);
var markers=${markers};
markers.forEach(function(m){
  var icon=L.divIcon({className:'',html:'<div class="pin" style="background:'+m.color+'"><svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="6"/></svg></div>',iconSize:[30,30],iconAnchor:[15,15]});
  var mk=L.marker([m.lat,m.lng],{icon:icon}).addTo(map);
  var body='';
  if(m.img){body+='<img src="'+m.img+'" style="width:190px;height:115px;object-fit:cover;border-radius:8px;display:block;margin:0 0 6px"/>';}
  if(m.rows){m.rows.forEach(function(r){
    if(r[0]){body+='<div style="margin:2px 0;line-height:1.35"><span style="color:#6B7280">'+esc(r[0])+': </span><span style="color:#111827">'+esc(r[1])+'</span></div>';}
    else{body+='<div style="margin:4px 0 0;color:#6B7280;font-style:italic">'+esc(r[1])+'</div>';}
  });}
  var pop='<div style="font-family:-apple-system,Roboto,Helvetica,sans-serif;font-size:13px;min-width:150px;max-width:220px"><div style="font-weight:700;font-size:14px;margin-bottom:5px;color:'+m.color+'">'+esc(m.title||'')+'</div>'+body+'</div>';
  mk.bindPopup(pop,{maxWidth:240});
});
</script></body></html>`;
}

export default function MapScreen({ token, lang, onNavigate }) {
  const t = useT(lang);
  const L = lang === "fi"
    ? { date: "Päivämäärä", river: "Joki", notes: "Muistiinpanot", status: "Tila", updated: "Päivitetty", camera: "Kamera", sensor: "Sääanturi", loc: "Sijainti", pending: "Odottaa tarkistusta", verified: "Vahvistettu", liveNote: "Live-lukemat Live-välilehdellä" }
    : { date: "Date", river: "River", notes: "Notes", status: "Status", updated: "Updated", camera: "Camera", sensor: "Weather sensor", loc: "Location", pending: "Pending review", verified: "Verified", liveNote: "Live readings on the Live tab" };

  const FILTERS = [
    { id: "observations", label: t("observations_label"), color: C.blue, icon: "eye" },
    { id: "cameras", label: t("cameras"), color: "#7C3AED", icon: "videocam" },
    { id: "sensors", label: t("sensors"), color: "#0891B2", icon: "pulse" },
  ];
  const [active, setActive] = useState({ observations: true, cameras: true, sensors: true });
  const [panelOpen, setPanelOpen] = useState(true);
  const insets = useSafeAreaInsets();
  const toggle = (id) => setActive((a) => ({ ...a, [id]: !a[id] }));

  const [data, setData] = useState({ observations: [], cameras: [], sensors: [] });
  useEffect(() => {
    let alive = true;
    (async () => {
      const authHeaders = token ? { Authorization: "Bearer " + token } : {};
      // Option A: a citizen user sees only their OWN observations on the map.
      let obsRes = await fetch(API_URL + "/observations/mine", { headers: authHeaders }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      if (!obsRes) obsRes = await fetch(API_URL + "/observations", { headers: authHeaders }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      const camRes = await fetch(API_URL + "/cameras-live").then((r) => (r.ok ? r.json() : null)).catch(() => null);
      if (!alive) return;

      const rawObs = Array.isArray(obsRes) ? obsRes : ((obsRes && obsRes.observations) || []);
      const observations = rawObs
        .filter((o) => o.latitude != null && o.longitude != null)
        .map((o) => {
          const label = t(o.ice_type) !== o.ice_type ? t(o.ice_type) : iceLabel(o.ice_type);
          const rows = [[L.date, fmtDate(o.created_at)]];
          if (o.river_name) rows.push([L.river, o.river_name]);
          if (o.notes) rows.push([L.notes, o.notes]);
          rows.push([L.status, (o.status === "verified" || o.status === "approved") ? L.verified : L.pending]);
          return { id: "o" + o.id, lat: o.latitude, lng: o.longitude, title: label, rows };
        });

      const camList = (camRes && camRes.cameras) || [];
      const cameras = camList
        .filter((c) => c.latitude != null && c.longitude != null)
        .map((c) => {
          const rows = [];
          if (c.image && c.image.timestamp) rows.push([L.updated, fmtDate(c.image.timestamp)]);
          return { id: "c" + c.id, lat: c.latitude, lng: c.longitude, title: c.name || L.camera, img: c.image && c.image.allas_url, rows };
        });

      const sensors = SENSOR_PINS.map((sp) => ({
        id: sp.id, lat: sp.lat, lng: sp.lng, title: L.sensor,
        rows: [[L.loc, sp.lat.toFixed(3) + ", " + sp.lng.toFixed(3)], ["", L.liveNote]],
      }));

      setData({ observations, cameras, sensors });
    })();
    return () => { alive = false; };
  }, [token, lang]);

  const html = buildHtml(active, data);
  const counts = {
    observations: active.observations ? data.observations.length : 0,
    cameras: active.cameras ? data.cameras.length : 0,
    sensors: active.sensors ? data.sensors.length : 0,
  };

  return (
    <View style={s.root}>
      <AppHeader onNavigate={onNavigate} />

      <View style={s.mapWrap}>
        <WebView originWhitelist={["*"]} source={{ html }} style={{ flex: 1 }} />

        <View style={s.filters}>
          {FILTERS.map((f) => (
            <TouchableOpacity key={f.id} style={[s.chip, { backgroundColor: active[f.id] ? f.color : "#fff" }]} onPress={() => toggle(f.id)} activeOpacity={0.85}>
              <Ionicons name={f.icon} size={16} color={active[f.id] ? "#fff" : f.color} />
              <Text style={[s.chipText, { color: active[f.id] ? "#fff" : f.color }]}>{f.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={s.fab} onPress={() => onNavigate("submit")} activeOpacity={0.9}>
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>

        <View style={[s.panel, shadow, { bottom: insets.bottom + 100 }]}>
          <TouchableOpacity style={s.panelHead} onPress={() => setPanelOpen((o) => !o)} activeOpacity={0.8}>
            <Text style={s.panelTitle}>{t("active_data_points")}</Text>
            <Ionicons name={panelOpen ? "chevron-down" : "chevron-up"} size={20} color={C.muted} />
          </TouchableOpacity>
          {panelOpen && (
            <>
              <View style={s.panelRow}>
                <View style={s.panelStat}>
                  <Ionicons name="eye" size={18} color="#0A84FF" />
                  <Text style={s.panelNum}>{String(counts.observations).padStart(2, "0")}</Text>
                  <Text style={s.panelLabel}>{t("observations_label")}</Text>
                </View>
                <View style={s.panelStat}>
                  <Ionicons name="videocam" size={18} color="#7C3AED" />
                  <Text style={s.panelNum}>{String(counts.cameras).padStart(2, "0")}</Text>
                  <Text style={s.panelLabel}>{t("live_cams")}</Text>
                </View>
                <View style={s.panelStat}>
                  <Ionicons name="pulse" size={18} color="#0891B2" />
                  <Text style={s.panelNum}>{String(counts.sensors).padStart(2, "0")}</Text>
                  <Text style={s.panelLabel}>{t("sensors")}</Text>
                </View>
              </View>
            </>
          )}
        </View>
      </View>

      <BottomNav active="map" onNavigate={onNavigate} />
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: topPad, paddingBottom: 14, paddingHorizontal: 20, backgroundColor: "#FAFAFC", zIndex: 5 },
  brand: { fontSize: 19, fontWeight: "700", color: C.blue },
  mapWrap: { flex: 1, position: "relative" },
  filters: { position: "absolute", top: 14, left: 14, gap: 8, zIndex: 10 },
  chip: { flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 24, ...shadow },
  chipText: { fontSize: 13, fontWeight: "700" },
  fab: { position: "absolute", right: 18, bottom: 150, width: 56, height: 56, borderRadius: 28, backgroundColor: C.blue, alignItems: "center", justifyContent: "center", zIndex: 10, ...shadow },
  panel: { position: "absolute", left: 14, right: 14, bottom: 90, backgroundColor: "#fff", borderRadius: 18, padding: 16, zIndex: 10 },
  panelHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  panelTitle: { fontSize: 15, fontWeight: "700", color: C.text },
  panelRow: { flexDirection: "row", justifyContent: "space-around", marginTop: 14 },
  panelStat: { alignItems: "center", gap: 3 },
  panelNum: { fontSize: 22, fontWeight: "800", color: C.text },
  panelLabel: { fontSize: 12, color: C.muted },
});
