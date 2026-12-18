// ClearFOSS demo :: i18n.js -- English and German texts.
// The texts themselves live in i18n/en.json and i18n/de.json.
import { byId, loadJson, pressOnly, remember, recall } from "./util.js";

let language = "en";
let texts = {};
const listeners = [];

// Look up a text by key and fill in {placeholders}. Unknown keys show the key itself.
export function t(key, values = {}) {
  const text = texts[key] ?? key;
  if (typeof text !== "string") return text;
  return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}

export const currentLanguage = () => language;

// Parts of the page register here to redraw their texts after a language switch.
export function onLanguageChange(redraw) {
  listeners.push(redraw);
}

// Put the texts into every element marked with data-i18n or data-i18n-label.
function applyToPage() {
  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = t(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll("[data-i18n-label]")) {
    element.setAttribute("aria-label", t(element.dataset.i18nLabel));
  }
}

// Switch the whole page to one language. The lang attribute tells screen readers
// which pronunciation to use (WCAG 3.1.1).
export async function setLanguage(next) {
  texts = await loadJson(`i18n/${next}.json`);
  language = next;
  document.documentElement.lang = next;
  applyToPage();
  pressOnly([byId("lang-en"), byId("lang-de")], byId(`lang-${next}`));
  remember("clearfoss-lang", next);
  for (const redraw of listeners) redraw();
}

// Start with the saved choice, else the browser's language.
export async function initI18n() {
  const browserLanguage = navigator.language?.startsWith("de") ? "de" : "en";
  byId("lang-en").addEventListener("click", () => setLanguage("en"));
  byId("lang-de").addEventListener("click", () => setLanguage("de"));
  await setLanguage(recall("clearfoss-lang") ?? browserLanguage);
}
