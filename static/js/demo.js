// ClearFOSS :: demo.js -- the code card on the start page: switch between messy and
// readable code. Both versions are already on the page; this only shows one of them.
import { byId, pressOnly } from "./util.js";

const versions = ["before", "after"];

// Show one version (code and notes) and hide the other.
function showVersion(name) {
  for (const version of versions) byId(`demo-${version}-code`).hidden = version !== name;
  pressOnly(versions.map((version) => byId(`demo-${version}`)), byId(`demo-${name}`));
}

for (const version of versions) {
  byId(`demo-${version}`).addEventListener("click", () => showVersion(version));
}
