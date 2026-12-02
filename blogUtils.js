import { useState, useEffect, useCallback } from "react";
import LOCAL_BLOGS from "./blogContent";

/* ── helpers ─────────────────────────────────────────────── */

/** Pick the first non-empty value for the given lang. */
const pick = (obj, names, lang) => {
  for (const n of names) {
    const key = `${n}_${lang}`;
    if (obj[key]) return obj[key];
  }
  for (const n of names) {
    const key = `${n}_en`;
    if (obj[key]) return obj[key];
  }
  return "";
};

/** Normalize an API or local blog entry into the flat shape the UI uses. */
export const normalizeBlog = (b, lang) => {
  const title = pick(b, ["title"], lang);
  const content = pick(b, ["content"], lang);
  const body = content;
  const words = (content || "").split(/\s+/).length;
  return {
    id: b.id,
    title,
    summary: (content || "").replace(/<[^>]*>/g, "").slice(0, 120),
    body,
    image: b.imageUrl || b.image_url || null,
    minutes: Math.max(1, Math.round(words / 200)),
    date: b.createdAt || b.created_at || null,
  };
};

/** Split content into paragraphs, stripping HTML tags. */
export const paragraphs = (text) =>
  (text || "")
    .replace(/<[^>]*>/g, "")
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

/** Merge local content into an API blog entry. */
const enrich = (blog, lang) => {
  const local = LOCAL_BLOGS[blog.id];
  if (!local) return blog;
  return {
    ...blog,
    title_en: local.title_en || blog.title_en,
    title_fi: local.title_fi || blog.title_fi,
    content_en: local.content_en || blog.content_en,
    content_fi: local.content_fi || blog.content_fi,
  };
};

/* ── hook ─────────────────────────────────────────────────── */

/**
 * Fetch blogs from the API, enrich with local content, and include
 * local-only entries.  Returns { items, status, reload }.
 *
 * status: "loading" | "ok" | "empty" | "error"
 */
export function useBlogs(apiUrl, token, lang) {
  const l = lang === "fi" ? "fi" : "en";
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const url = (apiUrl || "https://appapi.crowdice.fi") + "/blogs";
      const res = await fetch(url, {
        headers: token ? { Authorization: "Bearer " + token } : {},
      });
      const data = await res.json();
      const apiBlogs = Array.isArray(data) ? data : data.blogs || [];

      // IDs to hide (removed from the app but may still exist on the backend)
      const HIDDEN_IDS = new Set([11]); // 11 = Kiiminkijoki

      // Enrich API blogs with local content, filtering out hidden entries
      const enriched = apiBlogs
        .filter((b) => !HIDDEN_IDS.has(b.id))
        .map((b) => normalizeBlog(enrich(b, l), l));

      // Collect IDs already present from the API
      const apiIds = new Set(enriched.map((b) => b.id));

      // Add local-only entries (_localOnly flag or IDs missing from API)
      const localOnly = Object.entries(LOCAL_BLOGS)
        .filter(([id, entry]) => entry._localOnly || !apiIds.has(Number(id)))
        .map(([id, entry]) => normalizeBlog({ id: Number(id), ...entry }, l));

      const all = [...enriched, ...localOnly];
      setItems(all);
      setStatus(all.length ? "ok" : "empty");
    } catch (e) {
      console.warn("useBlogs fetch failed, using local-only content:", e);
      // Fallback: show all local blogs
      const all = Object.entries(LOCAL_BLOGS).map(([id, entry]) =>
        normalizeBlog({ id: Number(id), ...entry }, l)
      );
      if (all.length) {
        setItems(all);
        setStatus("ok");
      } else {
        setStatus("error");
      }
    }
  }, [apiUrl, token, l]);

  useEffect(() => { load(); }, [load]);

  return { items, status, reload: load };
}
