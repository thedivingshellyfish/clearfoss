// ClearFOSS :: scan-lines.js -- knows file types and tells comment lines from code lines.
// Pure functions: they get text and give numbers. Used by the automatic check.

// What we know about each file type: how comments start and how blocks nest.
// "brace" counts { }, "indent" counts indentation (Python), null skips nesting.
const slash = { comment: "//", nest: "brace" };
const hash = { comment: "#", nest: null };
const markup = (comment) => ({ comment, nest: null, markup: true });
export const fileTypes = {
  js: slash, mjs: slash, cjs: slash, jsx: slash, ts: slash, tsx: slash, java: slash, c: slash,
  h: slash, cpp: slash, cs: slash, go: slash, rs: slash, php: slash, swift: slash, kt: slash,
  css: { comment: "/*", nest: null, style: true }, scss: { ...slash, style: true },
  py: { comment: "#", nest: "indent" }, r: { comment: "#", nest: "brace" },
  rb: hash, sh: hash, jl: hash,
  html: markup("<!--"), htm: markup("<!--"), vue: markup("//"), svelte: markup("//"),
};

// File type of a path, or undefined if we do not check this kind of file.
export function typeOf(path) {
  const extension = path.split(".").pop().toLowerCase();
  return path.includes(".") ? fileTypes[extension] : undefined;
}

// Template comments of Hugo and other Go templates: {{/* ... */}} and {{- /* ... */ -}}.
// Written as a string, so the brace counter of RC-1 does not count its braces.
const goTemplateComment = new RegExp("^\\{\\{-?\\s*/\\*");

// Does this (trimmed) line start a comment in this file type?
function startsComment(line, type) {
  const starts = [type.comment, "/*", "*", "<!--", '"""', "'''", "#'"];
  return starts.some((start) => line.startsWith(start)) || goTemplateComment.test(line);
}

// Does this (trimmed) line open a comment that may run over several lines?
function opensBlockComment(line) {
  return line.startsWith("/*") || line.startsWith("<!--") || goTemplateComment.test(line);
}

// Mark each line as "blank", "comment" or "code". Block comments (/* */ and <!-- -->)
// may run over several lines, so we remember whether we are inside one.
export function classifyLines(text, type) {
  let inBlock = false;
  return text.split(/\r?\n/).map((raw) => {
    const line = raw.trim();
    if (inBlock) {
      inBlock = !(line.includes("*/") || line.includes("-->"));
      return "comment";
    }
    if (!line) return "blank";
    if (!startsComment(line, type)) return "code";
    inBlock = opensBlockComment(line) && !(line.includes("*/") || line.includes("-->"));
    return "comment";
  });
}

// Lines that are neither blank nor comments.
export const countCodeLines = (kinds) => kinds.filter((kind) => kind === "code").length;

// Does the file start with a comment? Skips lines that must come first,
// such as "#!/usr/bin/env", "<!DOCTYPE html>" or "use strict".
export function hasHeaderComment(text, kinds) {
  const lines = text.split(/\r?\n/);
  const mustComeFirst = /^(#!|<!doctype|<\?xml|["']use strict["'])/i;
  const first = lines.findIndex((line, index) =>
    kinds[index] !== "blank" && !mustComeFirst.test(line.trim()));
  return first >= 0 && kinds[first] === "comment";
}

// Number of lines that hold one long string literal (at least `width` characters):
// pasted HTML, SQL, texts or data. Long code lines without such a string do not count.
export function countLongLines(text, width) {
  const longString = new RegExp(`(["'\`])(?:\\\\.|(?!\\1).){${width},}\\1`);
  return text.split(/\r?\n/).filter((line) => longString.test(line)).length;
}
