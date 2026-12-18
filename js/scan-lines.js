// ClearFOSS demo :: scan-lines.js -- knows file types and tells comment lines from code lines.
// Pure functions: they get text and give numbers. Used by the automatic check.

// What we know about each file type: how comments start and how blocks nest.
// "brace" counts { }, "indent" counts indentation (Python), null skips nesting.
const slash = { comment: "//", nest: "brace" };
const hash = { comment: "#", nest: null };
const markup = (comment) => ({ comment, nest: null, markup: true });
export const fileTypes = {
  js: slash, mjs: slash, cjs: slash, jsx: slash, ts: slash, tsx: slash, java: slash, c: slash,
  h: slash, cpp: slash, cs: slash, go: slash, rs: slash, php: slash, swift: slash, kt: slash,
  css: { comment: "/*", nest: null }, scss: slash,
  py: { comment: "#", nest: "indent" }, r: { comment: "#", nest: "brace" },
  rb: hash, sh: hash, jl: hash,
  html: markup("<!--"), htm: markup("<!--"), vue: markup("//"), svelte: markup("//"),
};

// File type of a path, or undefined if we do not check this kind of file.
export function typeOf(path) {
  const extension = path.split(".").pop().toLowerCase();
  return path.includes(".") ? fileTypes[extension] : undefined;
}

// Does this (trimmed) line start a comment in this file type?
function startsComment(line, type) {
  const starts = [type.comment, "/*", "*", "<!--", '"""', "'''", "#'"];
  return starts.some((start) => line.startsWith(start));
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
    const opensBlock = line.startsWith("/*") || line.startsWith("<!--");
    inBlock = opensBlock && !(line.includes("*/") || line.includes("-->"));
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

// Number of lines wider than the limit.
export function countLongLines(text, width) {
  return text.split(/\r?\n/).filter((line) => line.length > width).length;
}
