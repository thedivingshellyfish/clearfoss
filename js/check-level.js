// ClearFOSS demo :: check-level.js -- turns quiz answers into a level and a next step.
// Follows section 4.5 of the guidelines. Pure functions: no page access.

export const criteriaIds = ["rc1", "rc2", "rc3", "rc4", "rc5", "rc5a", "rc6", "rc7"];
const basicIds = ["rc1", "rc3", "rc5", "rc5a"];
// "na" (no user interface, RC-7 only) counts as met: there is nothing to make accessible.
export const lightOf = { yes: "g", mostly: "y", no: "r", na: "n" };
const isMet = (light) => light === "g" || light === "n";

// Display label for an id, e.g. "rc5a" -> "RC-5a".
export const labelOf = (id) => "RC-" + id.slice(2);

// Highest level the answers reach: "exemplary", "basic", "adopted" or "".
export function levelOf(answers) {
  const lights = (ids) => ids.map((id) => lightOf[answers[id]] ?? "");
  const headerOk = answers.head === "yes";
  if (headerOk && lights(criteriaIds).every(isMet)) return "exemplary";
  if (headerOk && lights(basicIds).every((light) => light === "g" || light === "y")) return "basic";
  if (answers.readme === "yes" && answers.ai === "yes") return "adopted";
  return "";
}

// The one most useful next step, as a text key and its values.
export function nextStep(level, answers) {
  if (level === "exemplary") return ["next.exemplary", {}];
  if (level === "basic") {
    const open = criteriaIds.find((id) => !isMet(lightOf[answers[id]]));
    return ["next.open", { rc: labelOf(open) }];
  }
  if (answers.head !== "yes") return ["next.header", {}];
  const passes = (id) => ["g", "y"].includes(lightOf[answers[id]]);
  const blocking = basicIds.find((id) => !passes(id));
  if (blocking) return ["next.blocking", { rc: labelOf(blocking) }];
  return ["next.setup", {}];
}
