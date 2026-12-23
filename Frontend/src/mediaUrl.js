// Backend records use both "static/..." and "/static/..." under wp-content.
const base = (import.meta.env.VITE_BASE_URL || "https://velammal.edu.in/wp-content")
  .replace(/\/+$/, "");

export default function mediaUrl(value) {
  const path = Array.isArray(value) ? value[0] : value;
  if (typeof path !== "string" || !path.trim()) return undefined;
  if (/^(?:https?:|data:|blob:|\/\/)/i.test(path)) return path;
  return `${base}/${path.replace(/^\/+/, "")}`;
}
