import { useEffect, useState } from "react";

const ICE_LABELS = {
  sheet_ice: "Sheet ice", ice_fragments: "Ice fragments", open_water: "Open water",
  skim_ice: "Skim ice", border_ice: "Border ice", frazil_ice: "Frazil ice",
  pancake_ice: "Pancake ice", unknown: "Unknown",
};

const ICE_ICONS = {
  sheet_ice: "layers", ice_fragments: "snow", open_water: "water",
  skim_ice: "remove", border_ice: "git-branch", frazil_ice: "sparkles",
  pancake_ice: "ellipse", unknown: "help-circle",
};

export const iceLabel = (t) => ICE_LABELS[t] || "Observation";
export const iceIcon = (t) => ICE_ICONS[t] || "layers";

// Return the user's own observations. If the list carries no user_id
// (e.g. the public endpoint omits it), fall back to showing all items
// rather than an empty screen.
export function filterMine(items, user) {
  if (!Array.isArray(items)) return [];
  if (!user) return items;
  const hasUserIds = items.some((o) => o && o.user_id != null);
  return hasUserIds ? items.filter((o) => o.user_id === user.id) : items;
}

export function fmtDate(raw) {
  if (!raw) return "";
  const d = new Date(String(raw).replace(" ", "T"));
  if (isNaN(d)) return String(raw);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function useObservations(apiUrl, token, mineOnly = false) {
  const [state, setState] = useState({ status: "loading", items: [] });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const authHeaders = token ? { Authorization: "Bearer " + token } : {};
        let res = await fetch(apiUrl + (mineOnly ? "/observations/mine" : "/observations"), { headers: authHeaders });
        if (!res.ok && mineOnly) {
          // /observations/mine unavailable: fall back to the public list and filter client-side
          res = await fetch(apiUrl + "/observations", { headers: authHeaders });
        }
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.observations || [];
        if (alive) setState({ status: list.length ? "ok" : "empty", items: list });
      } catch (e) {
        if (alive) setState({ status: "error", items: [] });
      }
    })();
    return () => { alive = false; };
  }, [apiUrl, token, tick]);

  return { ...state, reload: () => { setState({ status: "loading", items: [] }); setTick((t) => t + 1); } };
}