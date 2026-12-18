// ClearFOSS :: badge.js -- shows the chosen badge and the Markdown to put in a README.
import { byId, sitePath, wireCopy } from "./util.js";
import { t } from "./i18n.js";

// Badge colours, the same as in the badge SVG files.
const colours = { adopted: "5A6B7A", basic: "0E6B73", exemplary: "08454B" };

// Build the README line: an image that links to the evidence.
function badgeMarkdown(level, link, folder, useShields) {
  const image = useShields
    ? `https://img.shields.io/badge/ClearFOSS-${level}-${colours[level]}`
    : `${folder.replace(/\/$/, "")}/badge-${level}.svg`;
  return `[![ClearFOSS: ${level}](${image})](${link})`;
}

function render() {
  const level = document.querySelector("input[name=b-level]:checked").value;
  const link = byId("b-link").value.trim() || "READABILITY.md";
  const folder = byId("b-path").value.trim() || ".";
  const image = byId("badge-img");
  image.src = sitePath(`img/badge-${level}.svg`);
  image.alt = `ClearFOSS: ${level}`;
  byId("badge-code").textContent = badgeMarkdown(level, link, folder, byId("b-shields").checked);
}

export function initBadge() {
  byId("badge-form").addEventListener("input", render);
  byId("badge-form").addEventListener("change", render);
  byId("badge-form").addEventListener("submit", (event) => event.preventDefault());
  wireCopy("copy-badge", "badge-code", t);
  render();
}
