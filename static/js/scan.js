// ClearFOSS :: scan.js -- the automatic check on the page:
// start it, show progress and results.
import { byId, escapeHtml } from "./util.js";
import { t } from "./i18n.js";
import { readLimits } from "./prompt.js";
import { applyAnswers } from "./check.js";
import { typeOf } from "./scan-lines.js";
import { analyzeFile } from "./scan-checks.js";
import { rateProject, answersFrom } from "./scan-rate.js";
import { metaEntries, glassboxEvidence } from "./scan-glassbox.js";
import { renderGlassbox } from "./glassbox-table.js";
import { selectFiles, parseGithubUrl, githubEntries, folderEntries, siteEntries, readAll }
  from "./scan-sources.js";

let lastResult = null;

const setStatus = (text) => { byId("scan-status").textContent = text; };

// Value column: the measured values, plus how many files READABILITY.md names as exception.
const valueText = (row) => t(row.key ?? `v.${row.id}`, row.values)
  + (row.noted ? ` ${t("v.noted", { n: row.noted })}` : "");

// Draw the results table. Each cell carries its column name for the phone layout.
function renderTable() {
  if (!lastResult) return;
  renderGlassbox(lastResult.glassbox);
  const head = ["res.crit", "res.light", "res.value", "res.files"].map((key) => t(key));
  const rows = lastResult.rows.map((row) => {
    const where = row.where.map((path) => `<code>${escapeHtml(path)}</code>`).join("<br>");
    return `<tr><th scope="row" data-l="${head[0]}">RC-${row.id.slice(2)}</th>
      <td data-l="${head[1]}"><span class="light">
        <span class="dot ${row.light}"></span>${t(`light.${row.light}`)}</span></td>
      <td data-l="${head[2]}">${escapeHtml(valueText(row))}</td>
      <td data-l="${head[3]}">${where}</td></tr>`;
  }).join("");
  byId("scan-result").innerHTML = `<table><caption>${t("res.caption")}</caption>
    <thead><tr>${head.map((name) => `<th scope="col">${name}</th>`).join("")}</tr></thead>
    <tbody>${rows}</tbody></table>
    <p class="small">${escapeHtml(t("scan.limits", lastResult.limits))}</p>`;
}

// Glass Box evidence: read the project's README, licence, disclosure and similar files.
async function checkGlassbox(entries, source) {
  const meta = metaEntries(entries);
  const texts = await readAll(meta, () => {});
  const metaFiles = meta.map((entry, i) => ({ path: entry.path, text: texts[i] }));
  const readability = metaFiles.find((file) => /(^|\/)READABILITY[^/]*$/i.test(file.path));
  return { evidence: glassboxEvidence(entries.map((entry) => entry.path), metaFiles, source),
    readability: readability?.text ?? "" };
}

// Run the whole check for one source: pick files, read, measure, rate, show.
// `source` says where the files come from: "github", "folder" or "site".
async function run(getEntries, sourceName, source) {
  const buttons = [byId("s-go"), byId("s-self")];
  buttons.forEach((button) => { button.disabled = true; });
  byId("scan-result").setAttribute("aria-busy", "true");
  try {
    const entries = await getEntries();
    const { files, tests } = selectFiles(entries);
    if (!files.length) return setStatus(t("scan.empty"));
    const progress = (n) => setStatus(t("scan.loading", { n: `${n}/${files.length}` }));
    const texts = await readAll(files, progress);
    const limits = readLimits();
    const results = files.map((file, i) =>
      analyzeFile(file.path, texts[i], typeOf(file.path), limits));
    const { evidence: glassbox, readability } = await checkGlassbox(entries, source);
    lastResult = { rows: rateProject(results, limits, readability), limits, glassbox };
    renderTable();
    applyAnswers(answersFrom(lastResult.rows, results));
    const done = t("scan.done", { n: files.length, source: sourceName, tests });
    setStatus(`${done} ${t("scan.applied")}`);
  } catch (error) {
    lastResult = null;
    byId("scan-result").innerHTML = "";
    renderGlassbox(null);
    const blocked = error instanceof TypeError;
    setStatus(blocked ? t("scan.blocked") : t("scan.fail", { msg: error.message }));
  } finally {
    buttons.forEach((button) => { button.disabled = false; });
    byId("scan-result").removeAttribute("aria-busy");
  }
}

// Start the check from the GitHub field. Explains the expected address if it does not fit.
function runGithub(event) {
  event.preventDefault();
  const repository = parseGithubUrl(byId("s-url").value);
  if (!repository) return setStatus(t("scan.badUrl"));
  setStatus(t("scan.listing"));
  run(() => githubEntries(repository), `${repository.owner}/${repository.repo}`, "github");
}

export function initScan() {
  byId("scan-form").addEventListener("submit", runGithub);
  byId("s-self").addEventListener("click", () => run(siteEntries, "ClearFOSS", "site"));
  byId("s-folder").addEventListener("change", (event) => {
    const files = event.target.files;
    const folderName = files[0]?.webkitRelativePath.split("/")[0];
    if (files.length) run(() => folderEntries(files), folderName, "folder");
  });
}
