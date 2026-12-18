// ClearFOSS demo :: data/check.js -- questions of the quick check.
// Their texts are in i18n/*.json under the key q.<id>.
// Kept as a module, not JSON, so the form exists before the page restores typed answers.
export const questions = [
  { id: "rc1", label: "RC-1" }, { id: "rc2", label: "RC-2" }, { id: "rc3", label: "RC-3" },
  { id: "rc4", label: "RC-4" }, { id: "rc5", label: "RC-5" }, { id: "rc5a", label: "RC-5a" },
  { id: "rc6", label: "RC-6" },
  { id: "rc7", label: "RC-7", answers: ["yes", "mostly", "no", "na"] },
  { id: "head", labelKey: "q.header", answers: ["yes", "no"] },
  { id: "readme", labelKey: "q.setup", answers: ["yes", "no"] },
  { id: "ai", labelKey: "q.setup", answers: ["yes", "no"] },
];

// Example answers, so the result is visible at first load.
export const sample = { rc1: "yes", rc2: "yes", rc3: "mostly", rc4: "mostly", rc5: "yes",
  rc5a: "no", rc6: "mostly", rc7: "yes", head: "yes", readme: "yes", ai: "yes" };
