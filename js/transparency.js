// ClearFOSS demo :: transparency.js -- the "glass box" section: where ClearFOSS stands
// on each Glass Box criterion. Status data in data/glassbox.json, texts in i18n/.
import { byId, escapeHtml, loadJson } from "./util.js";
import { t, onLanguageChange } from "./i18n.js";

// Status word and light for each state. Words, not only colours (WCAG 1.4.1).
const lightOf = { met: "g", draft: "y", open: "r" };

export async function initTransparency() {
  const items = await loadJson("data/glassbox.json");
  const render = () => {
    byId("gb-list").innerHTML = items.map((item) => {
      const status = escapeHtml(t(`gb.${item.status}`));
      return `<li><span class="dot ${lightOf[item.status]}"></span>
        <span><b>${status}:</b> ${escapeHtml(t(item.key))}</span></li>`;
    }).join("");
  };
  onLanguageChange(render);
  render();
}
