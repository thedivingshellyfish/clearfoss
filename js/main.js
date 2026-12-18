// ClearFOSS demo :: main.js -- starts every part of the page.
import { initI18n } from "./i18n.js";
import { initTheme } from "./theme.js";
import { initCheck } from "./check.js";
import { initBadge } from "./badge.js";
import { initDemo } from "./demo.js";
import { initCriteria } from "./criteria.js";
import { initPrompt } from "./prompt.js";
import { initScan } from "./scan.js";
import { initTransparency } from "./transparency.js";

// Forms are built at once, before typed values are restored. The other parts start
// once the texts are loaded. A part that fails shows a short note instead of
// breaking the whole page.
initCheck();
initBadge();
initTheme();
initScan();
await initI18n().catch(() => {});
const parts = [[initDemo, "demo-code"], [initCriteria, "crit-detail"], [initPrompt, "prompt-text"],
  [initTransparency, "gb-list"]];
for (const [start, boxId] of parts) {
  start().catch(() => {
    document.getElementById(boxId).textContent = "This part could not load its files.";
  });
}
