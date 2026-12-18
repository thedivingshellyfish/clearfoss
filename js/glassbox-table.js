// ClearFOSS demo :: glassbox-table.js -- shows the Glass Box evidence found by the check.
import { byId, escapeHtml } from "./util.js";
import { t } from "./i18n.js";

const lightOf = { yes: "g", no: "r", hand: "w" };

// Draw the table, or clear it when there is nothing to show.
export function renderGlassbox(rows) {
  if (!rows) {
    byId("glassbox-result").innerHTML = "";
    return;
  }
  const head = [t("gbx.crit"), t("gbx.found")];
  const body = rows.map((row) => {
    const word = escapeHtml(t(`gbx.${row.state}`) + (row.note ? `: ${row.note}` : ""));
    return `<tr><th scope="row" data-l="${head[0]}">${escapeHtml(t(row.key))}</th>
      <td data-l="${head[1]}"><span class="light">
        <span class="dot ${lightOf[row.state]}"></span>${word}</span></td></tr>`;
  }).join("");
  const headRow = head.map((name) => `<th scope="col">${escapeHtml(name)}</th>`).join("");
  byId("glassbox-result").innerHTML = `<table><caption>${escapeHtml(t("gbx.caption"))}</caption>
    <thead><tr>${headRow}</tr></thead>
    <tbody>${body}</tbody></table><p class="small">${escapeHtml(t("gbx.note"))}</p>`;
}
