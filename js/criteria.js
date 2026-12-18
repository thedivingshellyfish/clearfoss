// ClearFOSS demo :: criteria.js -- list of the seven criteria with an example for each.
import { byId, escapeHtml, loadJson, pressOnly } from "./util.js";
import { t, currentLanguage, onLanguageChange } from "./i18n.js";

let selected = 0;

// One code example with its heading.
const exampleHtml = (title, code) => `<div><b>${escapeHtml(title)}</b>
  <pre tabindex="0"><code>${escapeHtml(code)}</code></pre></div>`;

// Build the detail panel for one criterion: rule, reason, bad and better example.
function detailHtml(criterion) {
  return `<h3>${escapeHtml(criterion.id)} ${escapeHtml(criterion.name)}</h3>
    <p><b>${escapeHtml(criterion.rec)}</b></p>
    <p>${escapeHtml(criterion.why)}</p>
    <div class="pair">
      ${exampleHtml(t("crit.bad"), criterion.bad)}
      ${exampleHtml(t("crit.good"), criterion.good)}
    </div>`;
}

// Draw the list of buttons in the current language and show the selected criterion.
async function render() {
  const criteria = await loadJson(`data/criteria.${currentLanguage()}.json`);
  const list = byId("crit-list");
  list.innerHTML = criteria.map((criterion, index) =>
    `<button type="button" data-index="${index}" aria-pressed="false" aria-controls="crit-detail">
      <b>${escapeHtml(criterion.id)}</b><span>${escapeHtml(criterion.name)}</span>
    </button>`).join("");
  const buttons = [...list.querySelectorAll("button")];
  const show = (index) => {
    selected = index;
    pressOnly(buttons, buttons[index]);
    byId("crit-detail").innerHTML = detailHtml(criteria[index]);
  };
  buttons.forEach((button, index) => button.addEventListener("click", () => show(index)));
  show(selected);
}

export async function initCriteria() {
  onLanguageChange(render);
  await render();
}
