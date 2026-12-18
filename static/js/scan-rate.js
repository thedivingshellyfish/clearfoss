// ClearFOSS :: scan-rate.js -- sums up all file results into one traffic light per criterion.
// Thresholds follow section 4.4 of the guidelines. Pure functions: no page access.

const sum = (files, pick) => files.reduce((total, file) => total + pick(file), 0);
const percent = (part, whole) => (whole ? Math.round((100 * part) / whole) : 100);

// Paths of the (at most three) files with the highest value.
function worst(files, pick) {
  return files.filter((file) => pick(file) > 0)
    .sort((a, b) => pick(b) - pick(a)).slice(0, 3).map((file) => file.path);
}

// Pick a light: green if value <= green limit, yellow if <= yellow limit, else red.
const lightBelow = (value, green, yellow) => (value <= green ? "g" : value <= yellow ? "y" : "r");
const lightAbove = (value, green, yellow) => (value >= green ? "g" : value >= yellow ? "y" : "r");

// RC-7: only for projects with HTML. Without any, the criterion does not apply.
function rateAccessibility(files) {
  const pages = files.filter((file) => file.markup);
  if (!pages.length) return { id: "rc7", light: "n", key: "v.rc7na", values: {}, where: [] };
  const barriers = sum(pages, (f) => f.barriers);
  return { id: "rc7", light: lightBelow(barriers, 0, 3), values: { n: barriers },
    where: worst(pages, (f) => f.barriers) };
}

// One row per criterion: id, light, text key with values, and where to look.
export function rateProject(files, limits) {
  const total = files.length;
  const deep = files.filter((file) => file.nesting > limits.nesting);
  const short = files.filter((file) => file.codeLines <= limits.lines);
  const codeLines = sum(files, (file) => file.codeLines);
  const longLines = sum(files, (file) => file.longLines);
  const assets = sum(files, (file) => file.assets);
  const functions = sum(files, (file) => file.functions.total);
  const headShare = percent(files.filter((file) => file.header).length, total);
  const fnShare = percent(sum(files, (file) => file.functions.commented), functions);
  const longShare = percent(longLines, codeLines);
  // Shares instead of raw counts, so a big project is not judged harder than a small one.
  const assetShare = percent(files.filter((file) => file.assets > 0).length, total);
  const rc5aLight = assets === 0 && longShare <= 1 ? "g"
    : assetShare <= 5 && longShare <= 5 ? "y" : "r";
  const vague = sum(files, (f) => f.vagueNames);
  const vagueShare = percent(files.filter((f) => f.vagueNames > 0).length, total);
  const pages = files.filter((f) => f.markup);
  const inline = sum(files, (f) => f.inline);
  const inlineShare = pages.length ? percent(pages.filter((f) => f.inline > 0).length, pages.length) : 0;
  const rc6Light = headShare >= 90 && fnShare >= 70 ? "g"
    : headShare >= 60 && fnShare >= 40 ? "y" : "r";
  return [
    { id: "rc1", light: lightBelow(percent(deep.length, total), 0, 10),
      values: { n: deep.length, total, limit: limits.nesting },
      where: worst(deep, (f) => f.nesting) },
    { id: "rc2", light: lightBelow(vagueShare, 0, 10),
      values: { n: vague }, where: worst(files, (f) => f.vagueNames) },
    { id: "rc3", light: lightAbove(percent(short.length, total), 75, 60),
      values: { share: percent(short.length, total), limit: limits.lines },
      where: worst(files.filter((f) => f.codeLines > limits.lines), (f) => f.codeLines) },
    { id: "rc4", light: "w", values: {}, where: [] },
    { id: "rc5", light: lightBelow(inlineShare, 0, 10),
      values: { n: inline, hints: sum(files, (f) => f.htmlStrings) },
      where: worst(files, (f) => f.inline + f.htmlStrings) },
    { id: "rc5a", light: rc5aLight, values: { n: assets, long: longLines, width: limits.width },
      where: worst(files, (f) => f.assets * 100 + f.longLines) },
    { id: "rc6", light: rc6Light,
      values: { head: headShare, fn: fnShare },
      where: files.filter((f) => !f.header).slice(0, 3).map((f) => f.path) },
    rateAccessibility(files),
  ];
}

// Turn lights into quiz answers. RC-4 needs a human, so it is left out.
export function answersFrom(rows, files) {
  const answerOf = { g: "yes", y: "mostly", r: "no", n: "na" };
  const answers = {};
  for (const row of rows) if (answerOf[row.light]) answers[row.id] = answerOf[row.light];
  answers.head = files.every((file) => file.header) ? "yes" : "no";
  return answers;
}
