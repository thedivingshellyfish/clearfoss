// ClearFOSS demo :: theme.js -- light and dark mode, switched with two buttons (sun and moon).
import { byId, pressOnly, remember, recall } from "./util.js";

const root = document.documentElement;

// The mode now in use: set by this switch, by the host page, or by the system.
function currentMode() {
  if (root.dataset.theme) return root.dataset.theme;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Show the mode on the page and mark the matching button as pressed.
function applyMode(mode) {
  root.dataset.theme = mode;
  pressOnly([byId("theme-light"), byId("theme-dark")], byId(`theme-${mode}`));
}

export function initTheme() {
  applyMode(recall("clearfoss-theme") ?? currentMode());
  for (const mode of ["light", "dark"]) {
    byId(`theme-${mode}`).addEventListener("click", () => {
      applyMode(mode);
      remember("clearfoss-theme", mode);
    });
  }
}
