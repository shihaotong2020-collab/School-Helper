export function looksPersonal(text) {
  if (typeof text !== 'string') return false;
  const address = /\b(?:my (?:home )?address is|i live at)\b|\b\d{1,6}\s+(?:[\w.-]+\s+){1,4}(?:street|road|avenue|lane|drive|blvd|st|rd)\b/i;
  // Normalize a temporary copy for detection only. Keep the student's draft intact.
  const normalized = text
    .replace(/\s*(?:\(at\)|\[at\])\s*|[ \t]+at[ \t]+/gi, '@')
    .replace(/\s*(?:\(dot\)|\[dot\])\s*|[ \t]+dot[ \t]+/gi, '.');
  return address.test(text) || /[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i.test(normalized)
    || /\b[\w.+-]+at(?:gmail|hotmail|outlook|yahoo|icloud)\.com\b/i.test(normalized);
}
