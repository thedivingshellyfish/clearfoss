// ClearFOSS demo :: demo.js -- the code card in the hero: switch between messy and readable code.
import { byId, escapeHtml, loadJson, pressOnly } from "./util.js";
import { t, onLanguageChange } from "./i18n.js";

let versions = {};
let shown = "after";

// Show one version of the example code and its notes.
// The "before" notes are marked as problems, the "after" notes as fixes.
function showVersion(name) {
  shown = name;
  byId("demo-code").textContent = versions[name].code;
  const noteClass = name === "before" ? "bad" : "";
  byId("demo-notes").innerHTML = t(`demo.notes.${name}`)
    .map((note) => `<li class="${noteClass}">${escapeHtml(note)}</li>`).join("");
  pressOnly([byId("demo-before"), byId("demo-after")], byId(`demo-${name}`));
}

export async function initDemo() {
  versions = await loadJson("data/demo.json");
  byId("demo-before").addEventListener("click", () => showVersion("before"));
  byId("demo-after").addEventListener("click", () => showVersion("after"));
  onLanguageChange(() => showVersion(shown));
  showVersion(shown);
}
