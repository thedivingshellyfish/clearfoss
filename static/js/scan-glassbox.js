// ClearFOSS :: scan-glassbox.js -- looks for evidence of the Glass Box criteria
// in a repository: licence, AI disclosure, privacy statement, ORCID, Zenodo DOI.
// Pure functions: a machine sees only whether evidence is there, not whether it is true.

// Project files that usually hold the evidence, at the top level or one folder down.
const metaWords = "README|READABILITY|AI_DISCLOSURE|GLASSBOX|CITATION|LICEN[CS]E|COPYING"
  + "|PRIVACY|IMPRINT|IMPRESSUM";
const metaName = new RegExp(`(^|/)(${metaWords})[^/]*$`, "i");

export const metaEntries = (entries) =>
  entries.filter((entry) => metaName.test(entry.path) && entry.path.split("/").length <= 2);

// Text patterns, in English and German, that count as evidence.
const patterns = {
  imprint: /imprint|impressum|contact|kontakt|responsible|verantwortlich|maintainer/i,
  aiUse: /\b(AI|KI)[ -](disclosure|offenlegung)|(written|built) with (AI|Claude|Copilot)|mit KI/i,
  ethics: /reflection|reflexion|ethic|ethik/i,
  checked: /how (the )?(code|project) is checked|wie (der code|das projekt) geprüft|\btests?\b/i,
  free: /free to use|no paywall|kostenlos|frei nutzbar|keine bezahlschranke/i,
  noTrade: /not sold|no tracking|no usage data|nicht verkauft|kein tracking|keine nutzungsdaten/i,
  privacy: /privacy|datenschutz|sends nothing|network/i,
  orcid: /orcid\.org\/\d{4}-\d{4}-\d{4}-\d{3}[\dX]/,
  zenodo: /10\.5281\/zenodo\.\d+/,
};

// One row per criterion: text key and state ("yes", "no" or "hand").
// `source` is "github", "folder" or "site"; GitHub repositories are public by definition.
export function glassboxEvidence(paths, metaFiles, source) {
  const text = metaFiles.map((file) => file.text).join("\n");
  const hasFile = (name) => metaFiles.some((file) => name.test(file.path));
  const says = (key) => patterns[key].test(text);
  const yesNo = (found) => (found ? "yes" : "no");
  const history = source === "github" || paths.some((path) => path.startsWith(".git/"));
  const testsOrCi = paths.some((path) => /(^|\/)(tests?|\.github\/workflows)\//.test(path));
  const claimed = text.match(/Level reached:\**\s*(Maxim|Plus|Excellent)/i);
  return [
    { key: "gbx.c1", state: says("imprint") ? "hand" : "no" },
    { key: "gbx.c2", state: history ? "yes" : "hand" },
    { key: "gbx.ai", state: yesNo(hasFile(/AI_DISCLOSURE/i) || says("aiUse")) },
    { key: "gbx.eth", state: yesNo(says("ethics")) },
    { key: "gbx.chk", state: yesNo(testsOrCi || says("checked")) },
    { key: "gbx.c4", state: yesNo(hasFile(/LICEN[CS]E|COPYING/i)) },
    { key: "gbx.c5", state: yesNo(says("free") && says("noTrade")) },
    { key: "gbx.c6", state: yesNo(hasFile(/PRIVACY/i) || says("privacy")) },
    { key: "gbx.c7", state: yesNo(says("orcid")) },
    { key: "gbx.c8", state: yesNo(says("zenodo")) },
    { key: "gbx.self", state: yesNo(hasFile(/GLASSBOX/i)), note: claimed?.[1] ?? "" },
  ];
}
