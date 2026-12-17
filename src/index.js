/** Capitalize the first letter of a string. */
export function capitalize(text) {
  if (!text) return "";
  return text[0].toUpperCase() + text.slice(1);
}

/** Collapse runs of whitespace into a single space and trim the ends. */
export function squish(text) {
  return String(text).replace(/\s+/g, " ").trim();
}

/** Cut text down to at most max characters, ending with "…" when it is cut. */
export function truncate(text, max) {
  if (max < 1) return "";
  const str = String(text);
  if (str.length <= max) return str;
  return str.slice(0, max - 1) + "…";
}
