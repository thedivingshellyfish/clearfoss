// ClearFOSS :: prompt.js -- builds the AI system prompt and READABILITY.md from the form,
// with the optional Glass Box rules and notes on the sister project ValidFOSS.
import { byId, fillTemplate, loadText, pressOnly, wireCopy } from "./util.js";
import { t, currentLanguage } from "./i18n.js";

let templates = {};
let shown = "prompt";

// Read the form fields into one object of template values.
// Empty fields fall back to the ClearFOSS defaults.
export function readLimits() {
  const field = (id, fallback) => byId(id).value.trim() || fallback;
  const target = byId("p-target");
  return {
    name: field("p-name", "this project"),
    lines: field("p-lines", "120"),
    width: field("p-width", "100"),
    nesting: field("p-nesting", "3"),
    lang: field("p-lang", "English"),
    header: field("p-header", "# <project> :: <file> -- purpose"),
    target: target.selectedOptions[0].textContent,
  };
}

// Load all templates in the current language.
async function loadTemplates() {
  const language = currentLanguage();
  templates = {
    prompt: await loadText(`templates/prompt.${language}.txt`),
    readme: await loadText(`templates/readability.${language}.txt`),
    glassbox: await loadText(`templates/glassbox.${language}.txt`),
    family: await loadText(`templates/family.${language}.txt`),
  };
}

// Fill the chosen template and say where the result should be saved.
function render() {
  const values = readLimits();
  // The Glass Box rules and the ValidFOSS notes are optional and only part of the prompt.
  const isPrompt = shown === "prompt";
  const addGlassBox = isPrompt && byId("p-glassbox").checked;
  const addFamily = isPrompt && byId("p-family").checked;
  byId("prompt-text").textContent = fillTemplate(templates[shown], values)
    + (addGlassBox ? templates.glassbox : "") + (addFamily ? templates.family : "");
  byId("prompt-hint").textContent = shown === "prompt"
    ? t("hint.prompt", { target: values.target }) : t("hint.readme");
}

export async function initPrompt() {
  for (const name of ["prompt", "readme"]) {
    byId(`out-${name}`).addEventListener("click", (event) => {
      shown = name;
      pressOnly([byId("out-prompt"), byId("out-readme")], event.currentTarget);
      render();
    });
  }
  byId("prompt-form").addEventListener("input", render);
  byId("prompt-form").addEventListener("submit", (event) => event.preventDefault());
  wireCopy("copy-prompt", "prompt-text", t);
  await loadTemplates();
  render();
}
