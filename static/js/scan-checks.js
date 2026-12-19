// ClearFOSS :: scan-checks.js -- measures one file against RC-1, RC-2, RC-5, RC-5a and RC-6.
// All results are estimates from patterns in the text, not a full code analysis.
import { classifyLines, countCodeLines, countLongLines, hasHeaderComment } from "./scan-lines.js";

// Count how often any of the patterns occurs in the text.
const countAll = (text, patterns) =>
  patterns.reduce((sum, pattern) => sum + (text.match(pattern) ?? []).length, 0);

// Remove strings and line comments, so braces inside them are not counted.
const stripStrings = (line) =>
  line.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, "").replace(/\/\/.*$/, "");

// Words before "(...)" that start a block, not a function: if (x) { ... }.
const blockWords = new Set(["if", "for", "while", "switch", "catch", "with", "repeat"]);

// Does the brace at this point open a function body? "function (a) {", "(a) => {",
// or a method "name(a) {". The name before the brackets was kept in `callee`.
const opensFunction = (before, callee) =>
  /=>\s*$/.test(before) || (/\)\s*$/.test(before) && callee !== null && !blockWords.has(callee));

// Brace languages: deepest { } level inside one function. A function inside a
// function (a callback, a Shiny module) starts counting again from zero.
function braceDepth(lines) {
  const braces = [], parens = [];
  let text = "", lastCallee = null, deepest = 0;
  for (const char of lines.map(stripStrings).join("\n")) {
    if (char === "(") parens.push(text.match(/([A-Za-z_$][\w$.]*)\s*$/)?.[1] ?? "");
    if (char === ")") lastCallee = parens.pop() ?? null;
    if (char === "{") {
      braces.push(opensFunction(text.slice(-200), lastCallee));
      const sinceFunction = braces.length - 1 - braces.lastIndexOf(true);
      deepest = Math.max(deepest, braces.lastIndexOf(true) >= 0 ? sinceFunction : sinceFunction - 1);
    }
    if (char === "}") braces.pop();
    if (/\S/.test(char) && char !== ")") lastCallee = null;
    text += char;
  }
  return Math.max(0, deepest);
}

// Python: how many if/for/while/with/try blocks sit inside each other within one def.
// Lines inside open brackets continue the line above and are skipped.
function indentDepth(lines) {
  const stack = [];
  let open = 0, deepest = 0;
  for (const line of lines) {
    const code = stripStrings(line).replace(/#.*$/, "");
    const continued = open > 0;
    open = Math.max(0, open + (code.match(/[([{]/g) ?? []).length - (code.match(/[)\]}]/g) ?? []).length);
    if (continued || !code.trim()) continue;
    const indent = line.match(/^\s*/)[0].length;
    while (stack.length && stack[stack.length - 1].indent >= indent) stack.pop();
    if (!/:\s*$/.test(code)) continue;
    stack.push({ indent, def: /^\s*(async\s+)?(def|class)\b/.test(code) });
    const lastDef = stack.map((entry) => entry.def).lastIndexOf(true);
    deepest = Math.max(deepest, stack.length - 1 - lastDef);
  }
  return deepest;
}

// RC-1: deepest nesting inside a function, or 0 for file types we do not measure.
function nestingDepth(text, kinds, type) {
  const lines = text.split(/\r?\n/).filter((line, index) => kinds[index] === "code");
  if (type.nest === "brace") return braceDepth(lines);
  if (type.nest === "indent") return Math.round(indentDepth(lines));
  return 0;
}

// RC-2: names that say nothing, such as tmp, data2, proc2. ("bar" is left out:
// a nav bar or action bar is a clear name.)
// "tmp" for a temporary file or folder (tempfile, mktemp) is a clear name and is not counted.
const vagueWords = "tmp\\d*|temp\\d*|foo|baz|data\\d+|proc\\d+|func\\d+|stuff";
const vagueNames = [
  new RegExp(`\\b(?:let|const|var|def|function)\\s+(${vagueWords})\\b`, "g"),
  new RegExp(`^\\s*(${vagueWords})\\s*(<-|=)(?![=]|[^\\n]*(tempfile|mktemp|TemporaryDirectory|tempdir))`, "gm"),
];

// RC-5: inline CSS and JavaScript in HTML (automatic), HTML inside code strings (hint only).
// Not counted: <style> and <script> that hold only a build-time placeholder, such as
// {{ $css.Content }} (Hugo) or /*%%TEMPLATE_CSS%%*/: a build step copies a separate
// file in. Also not counted: style="--x: ..." that only passes values.
// The template part is written as a string, so the brace counter of RC-1 does not count it.
const placeholder = "\\{\\{[^\\n]*?\\}\\}|/\\*\\s*%%\\w+%%\\s*\\*/|%%\\w+%%";
const onlyTemplate = (tag) => `(?!\\s*(${placeholder})\\s*</${tag}>)`;
const inlinePatterns = [
  new RegExp(`<style[^>]*>${onlyTemplate("style")}`, "gi"), /\sstyle\s*=\s*["'](?!\s*--)/gi,
  new RegExp(`<script\\b(?![^>]*\\b(src=|type=["']application/(ld\\+)?json))[^>]*>${onlyTemplate("script")}`, "gi"),
  /\son[a-z]+\s*=\s*["']/gi,
];
const htmlInStrings = [/["'`]\s*<(div|span|p|a|b|ul|li|table|tr|td|h[1-6]|button|img)\b/gi];

// RC-5a: pasted assets: SVG markup, SVG path data and Base64 data.
const assetPatterns = [/<svg[\s>]/gi, /\bd="M[\d\s.,-]/g, /base64,[A-Za-z0-9+/]{20}/g];

// RC-7: barriers that show in the HTML itself: page without language,
// image without alt text, tabindex that changes the natural order.
const barrierPatterns = [
  /<html(?=[\s>])(?![^>]*\blang\b)[^>]*>/gi, /<img(?![^>]*\balt=)[^>]*>/gi, /tabindex="[1-9]/gi,
];

// RC-6: top-level function definitions in common languages.
const functionStarts = [
  /^(export\s+)?(default\s+)?(async\s+)?function\b/,
  /^(export\s+)?(const|let)\s+\w+\s*=\s*(async\s*)?(\([^)]*\)|\w+)\s*=>/,
  /^\s{0,4}(async\s+)?def\s/, /^[\w.]+\s*(<-|=)\s*function\b/, /^func\s/, /^(pub\s+)?fn\s/,
];

// Is there a comment right above line `index` (blank lines skipped), or a docstring below?
function hasCommentNear(lines, kinds, index) {
  let above = index - 1;
  while (above >= 0 && kinds[above] === "blank") above -= 1;
  return kinds[above] === "comment" || /^\s*("""|''')/.test(lines[index + 1] ?? "");
}

// RC-6: how many functions there are and how many have a comment.
function functionComments(text, kinds) {
  const lines = text.split(/\r?\n/);
  const starts = lines.map((line, index) => index)
    .filter((index) => kinds[index] === "code" && functionStarts.some((p) => p.test(lines[index])));
  const commented = starts.filter((index) => hasCommentNear(lines, kinds, index)).length;
  return { total: starts.length, commented };
}

// Translation and text catalogs hold UI texts on purpose, whatever their file type.
const isTextCatalog = (path) => /(^|[\/_.-])(i18n|l10n|locale|locales|translations?|catalog)([\/_.-]|$)/i.test(path);

// The text without comment lines: "<svg>" named in a comment is no pasted asset.
const codeOnly = (text, kinds) =>
  text.split(/\r?\n/).filter((line, index) => kinds[index] !== "comment").join("\n");

// Signs that a line fills values in: ${x}, %s/%d, "..." + x, paste(), .format(), f"...".
const fillsIn = /\$\{|%[sd]|["'`]\s*\+|\+\s*["'`]|\bpaste0?\(|\.format\(|\bf["']/;
// Shapes drawn on the same line as the <svg> tag. Without them the tag only wraps
// a drawing that lives elsewhere (for example a file that was read in).
const drawsShape = /<(path|circle|rect|polygon|polyline|ellipse|line|g)\b/;

// RC-5a: pasted assets. An <svg> tag counts when it holds a drawing and does not fill
// in values (a chart built from data is fine, guidelines section RC-5a).
// Path data and Base64 always count.
function countAssets(text, type) {
  if (type.markup) return countAll(text, assetPatterns.slice(2));
  const pasted = text.split("\n")
    .filter((line) => drawsShape.test(line) && !fillsIn.test(line)).join("\n");
  return countAll(pasted, assetPatterns.slice(0, 1)) + countAll(text, assetPatterns.slice(1));
}

// All measurements for one file.
export function analyzeFile(path, text, type, limits) {
  const kinds = classifyLines(text, type);
  return {
    path,
    codeLines: countCodeLines(kinds),
    nesting: nestingDepth(text, kinds, type),
    vagueNames: countAll(text, vagueNames),
    inline: type.markup ? countAll(text, inlinePatterns) : 0,
    htmlStrings: type.markup || isTextCatalog(path) ? 0 : countAll(text, htmlInStrings),
    markup: Boolean(type.markup),
    barriers: type.markup ? countAll(text, barrierPatterns) : 0,
    // SVG in an HTML or SVG file is ordinary markup; in code it is a pasted asset.
    assets: countAssets(codeOnly(text, kinds), type),
    // Long lines only count in code: markup and stylesheets wrap on their own.
    longLines: type.markup || type.style || isTextCatalog(path) ? 0 : countLongLines(text, limits.width),
    header: hasHeaderComment(text, kinds),
    functions: functionComments(text, kinds),
  };
}
