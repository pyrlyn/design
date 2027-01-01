// Checks the vault and the token file. No dependencies: `node scripts/check.mjs`.
//
// - every token in macos/tokens.json has a type of the DTCG format and a value of that shape;
// - every token name in the notes and specifications exists;
// - every relative link, wiki-link, embed and heading anchor resolves.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, extname, join, normalize, relative } from "node:path";
import { fileURLToPath } from "node:url";

const TOKEN_FILE = "macos/tokens.json";
/** Specifications drop this prefix: `glass.80` is `color.glass.80`. */
const IMPLIED_GROUP = "color";

const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const isQuantity = (units) => (value) =>
  isObject(value) && Number.isFinite(value.value) && units.includes(value.unit);
const isDimension = isQuantity(["px", "rem"]);
const isNumber = (value) => Number.isFinite(value);
// The format's colour objects are not used yet; README.md names the difference.
const isColor = (value) =>
  typeof value === "string" &&
  /^(#[0-9A-F]{6}|rgba\(\d{1,3}, \d{1,3}, \d{1,3}, (0|1)\.\d\d\))$/.test(value);
const isShadow = (value) =>
  isObject(value) &&
  isColor(value.color) &&
  ["offsetX", "offsetY", "blur", "spread"].every((key) => isDimension(value[key])) &&
  [undefined, true, false].includes(value.inset);
const listOf = (check) => (value) =>
  Array.isArray(value) && value.length > 0 && value.every((item) => check(item));

const TYPES = {
  color: isColor,
  dimension: isDimension,
  duration: isQuantity(["ms", "s"]),
  number: isNumber,
  cubicBezier: (value) =>
    listOf(isNumber)(value) &&
    value.length === 4 &&
    [value[0], value[2]].every((x) => x >= 0 && x <= 1),
  fontFamily: listOf((name) => typeof name === "string" && name !== ""),
  shadow: (value) => isShadow(value) || listOf(isShadow)(value),
  // Not a type of the format; only `meta` uses it. README.md names the difference.
  string: (value) => typeof value === "string",
};

/** Names of all tokens and groups, and the problems of the token values. */
export function readTokens(root) {
  const names = new Set();
  const problems = [];
  const walk = (node, path) => {
    if (path.length > 0) names.add(path.join("."));
    if (!("$value" in node)) {
      for (const [key, child] of Object.entries(node)) {
        if (!key.startsWith("$")) walk(child, [...path, key]);
      }
      return;
    }
    const check = Object.hasOwn(TYPES, node.$type) ? TYPES[node.$type] : undefined;
    const name = path.join(".");
    if (!check) problems.push(`${name}: unknown type ${node.$type}`);
    else if (!check(node.$value)) problems.push(`${name}: not a ${node.$type} value`);
    if (node.$type === "string" && path[0] !== "meta") problems.push(`${name}: string is for meta`);
  };
  walk(root, []);
  return { names, problems };
}

/** Same length, so that line numbers stay right. */
const blank = (text) => text.replace(/[^\n]/g, " ");
const withoutFences = (text) => text.replace(/^```[\s\S]*?^```/gm, blank);
/** Inline code that shows a link is blanked; code inside a link, as in a heading, stays. */
const withoutCode = (text) =>
  withoutFences(text).replace(/`[^`\n]*`/g, (code) => (code.includes("[") ? blank(code) : code));
const lineOf = (text, index) => text.slice(0, index).split("\n").length;

/**
 * Inline code such as `glass.80` or `blur.lg` is a token name. File names have a known extension,
 * and `glass.40–80` names both ends of a range.
 */
export function unknownTokens(text, names) {
  const clean = withoutFences(text);
  const exists = (name) => names.has(name) || names.has(`${IMPLIED_GROUP}.${name}`);
  return [...clean.matchAll(/`([A-Za-z]+(?:\.[A-Za-z0-9]+)+)(?:–([A-Za-z0-9]+))?`/g)].flatMap(
    (match) => {
      const [, name, rangeEnd] = match;
      if ([".md", ".json", ".jpg", ".svg", ".swift", ".mjs", ".yml"].includes(extname(name))) {
        return [];
      }
      const last = rangeEnd && `${name.slice(0, name.lastIndexOf("."))}.${rangeEnd}`;
      return [name, last]
        .filter((used) => used && !exists(used))
        .map((used) => `${lineOf(clean, match.index)}: no token ${used}`);
    },
  );
}

const headingText = (heading) => heading.replace(/[`*]/g, "").trim();
const headings = (text) =>
  [...withoutFences(text).matchAll(/^#{1,6} (.*)$/gm)].map((match) => headingText(match[1]));
/** GitHub's anchor of a heading. */
const slug = (heading) =>
  heading
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_\- ]/gu, "")
    .replaceAll(" ", "-");

/** `files` maps each path from the repository root to its text, or to null when it is not a note. */
export function brokenLinks(path, files) {
  const text = withoutCode(files.get(path));
  const notes = [...files.keys()].filter((file) => files.get(file) !== null);
  const problems = [];
  const report = (match, message) =>
    problems.push(`${lineOf(text, match.index)}: ${message} in ${match[0]}`);

  for (const match of text.matchAll(/!?\[\[([^\]\n]*)\]\]/g)) {
    // The part before the alias; a table escapes the bar.
    const [link] = match[1].split(/\\?\|/);
    const [target, heading] = link.split("#");
    const found =
      target === ""
        ? path
        : (notes.find((note) => note === `${target}.md` || basename(note, ".md") === target) ??
          [...files.keys()].find((file) => file === target || basename(file) === target));
    if (!found) report(match, "no note");
    else if (heading && !headings(files.get(found) ?? "").includes(headingText(heading))) {
      report(match, "no heading");
    }
  }

  for (const match of text.matchAll(/\]\(<?([^)>]+?)>?\)/g)) {
    if (/^[a-z][a-z+.-]*:/i.test(match[1])) continue;
    const [target, anchor] = decodeURIComponent(match[1]).split("#");
    const file = target === "" ? path : normalize(join(dirname(path), target));
    const isFolder = [...files.keys()].some((known) => known.startsWith(`${file.replace(/\/$/, "")}/`));
    if (!files.has(file) && !isFolder) report(match, "no file");
    else if (anchor && !headings(files.get(file) ?? "").map(slug).includes(anchor)) {
      report(match, "no heading");
    }
  }
  return problems;
}

function readFiles(root) {
  const files = new Map();
  const walk = (folder) => {
    for (const name of readdirSync(folder)) {
      if (name === ".git" || name === "node_modules") continue;
      const path = join(folder, name);
      if (statSync(path).isDirectory()) walk(path);
      else files.set(relative(root, path), name.endsWith(".md") ? readFileSync(path, "utf8") : null);
    }
  };
  walk(root);
  return files;
}

/** All problems of the repository at `root`, one line each. */
export function check(root) {
  const tokenPath = join(root, TOKEN_FILE);
  if (!existsSync(tokenPath)) return [`${TOKEN_FILE}: missing`];
  const { names, problems } = readTokens(JSON.parse(readFileSync(tokenPath, "utf8")));
  const files = readFiles(root);
  return [
    ...problems.map((problem) => `${TOKEN_FILE}: ${problem}`),
    ...[...files].flatMap(([path, text]) =>
      text === null
        ? []
        : [...unknownTokens(text, names), ...brokenLinks(path, files)].map(
            (problem) => `${path}:${problem}`,
          ),
    ),
  ];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const problems = check(fileURLToPath(new URL("..", import.meta.url)));
  for (const problem of problems) console.error(problem);
  console.log(problems.length === 0 ? "Tokens and links are fine." : `${problems.length} problems`);
  process.exitCode = problems.length === 0 ? 0 : 1;
}
