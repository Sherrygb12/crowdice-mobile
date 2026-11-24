import { useState, useEffect, useContext } from "react";
import { LanguageContext } from "./LanguageContext";
import LOCAL_BLOGS from "./blogContent";

const API =
  "https://appapi.crowdice.fi/blogs";

/* ── helpers ─────────────────────────────────────────────── */

/** Pick the first non-empty value from a list of field names. */
const pick = (obj, names, lang) => {
  for (const n of names) {
    const key = `${n}_${lang}`;
    if (obj[key]) return obj[key];
  }
  // fallback to English
  for (const n of names) {
    const key = `${n}_en`;
    if (obj[key]) return obj[key];
  }
  return "";
};

/** Normalize an API or local blog entry into a flat shape. */
const normalizeBlog = (b, lang) => ({
  id: b.id,
  title: pick(b, ["title"], lang),
  content: pick(b, ["content"], lang),
  imageUrl: b.imageUrl || b.image_url || null,
  createdAt: b.createdAt || b.created_at || null,
});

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
    title: pick(local, ["title"], lang) || blog.title,
    content: pick(local, ["content"], lang) || blog.content,
  };
};

/* ── hook ─────────────────────────────────────────────────── */

export function useBlogs() {
  const { language } = useContext(LanguageContext);
  const lang = language || "en";

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(API);
        const data = await res.json();
        const apiBlogs = (Array.isArray(data) ? data : data.blogs || []);

        // Enrich API blogs with local content
        const enriched = apiBlogs.map((b) =>
          normalizeBlog(enrich(b, lang), lang)
        );

        // Collect IDs already present from the API
        const apiIds = new Set(enriched.map((b) => b.id));

        // Add local-only entries (those with _localOnly flag
        // or IDs not present in the API response)
        const localOnly = Object.entries(LOCAL_BLOGS)
          .filter(([id, entry]) => {
            const numId = Number(id);
            return entry._localOnly || !apiIds.has(numId);
          })
          .map(([id, entry]) =>
            normalizeBlog({ id: Number(id), ...entry }, lang)
          );

        if (!cancelled) {
          setBlogs([...enriched, ...localOnly]);
          setLoading(false);
        }
      } catch (e) {
        console.warn("useBlogs fetch failed, using local-only content:", e);
        // Fallback: show all local blogs
        const all = Object.entries(LOCAL_BLOGS).map(([id, entry]) =>
          normalizeBlog({ id: Number(id), ...entry }, lang)
        );
        if (!cancelled) {
          setBlogs(all);
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [lang]);

  return { blogs, loading };
}
