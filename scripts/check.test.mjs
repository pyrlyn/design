import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { brokenLinks, check, readTokens, unknownTokens } from "./check.mjs";

const px = (value) => ({ value, unit: "px" });
const names = new Set(["color", "color.glass", "color.glass.40", "color.glass.80", "blur", "blur.lg"]);

test("this repository has no problems", () => {
  assert.deepEqual(check(new URL("..", import.meta.url).pathname), []);
});

test("token values have the shape of their type", () => {
  const layer = {
    color: "rgba(0, 0, 0, 0.10)",
    offsetX: px(0),
    offsetY: px(1),
    blur: px(2),
    spread: px(0),
  };
  const good = {
    a: { $value: px(4), $type: "dimension" },
    b: { $value: { value: 90, unit: "ms" }, $type: "duration" },
    c: { $value: [layer, { ...layer, inset: true }], $type: "shadow" },
    d: { $value: [0.2, 0.8, 0.2, 1], $type: "cubicBezier" },
    meta: { version: { $value: "1.0.0", $type: "string" } },
  };
  assert.deepEqual(readTokens(good).problems, []);
  assert.ok(readTokens(good).names.has("meta.version"));

  const bad = {
    a: { $value: "4px", $type: "dimension" },
    b: { $value: { value: 90, unit: "px" }, $type: "duration" },
    c: { $value: [{ ...layer, blur: 2 }], $type: "shadow" },
    d: { $value: [2, 0.8, 0.2, 1], $type: "cubicBezier" },
    e: { $value: "0 1px 2px", $type: "string" },
    f: { $value: 1, $type: "toString" },
    g: { $value: "red", $type: "color" },
  };
  assert.deepEqual(
    readTokens(bad).problems.map((problem) => problem.split(":")[0]),
    ["a", "b", "c", "d", "e", "f", "g"],
  );
});

test("a token name that does not exist is reported with its line", () => {
  assert.deepEqual(unknownTokens("`glass.80`, `color.glass.40`, `blur.lg`", names), []);
  assert.deepEqual(unknownTokens("`glass.40–80` in `tokens.json` and `DESIGN.md`", names), []);
  assert.deepEqual(unknownTokens("```\n`glass.1`\n```\n\n`glass.90` `glas.80`", names), [
    "5: no token glass.90",
    "5: no token glas.80",
  ]);
  assert.deepEqual(unknownTokens("`glass.40–85`", names), ["1: no token glass.85"]);
});

test("links, embeds and anchors must resolve", () => {
  const files = new Map([
    ["docs/Home.md", ""],
    ["docs/Token Reference.md", "# Token Reference\n\n## 2. Glass & `Ink` (HIG)\n"],
    ["macos/tokens.json", null],
    ["macos/assets/a.jpg", null],
  ]);
  const problems = (text) => brokenLinks("docs/Home.md", files.set("docs/Home.md", text));

  const good = [
    "## Here",
    "[[Token Reference]] [[Token Reference#2. Glass & `Ink` (HIG)|alias]] [[#Here]] ![[a.jpg]]",
    "| [[Token Reference\\|in a table]] |",
    "[a](../macos/tokens.json) [b](<Token Reference.md>) [c](Token%20Reference.md#2-glass--ink-hig)",
    "[d](../macos) [e](../macos/assets/) [f](https://example.com/none) `[[not a link]]`",
  ];
  assert.deepEqual(problems(good.join("\n")), []);

  const bad = [
    "[[Missing]]",
    "[[Token Reference#3. Gone]]",
    "![[b.jpg]]",
    "[a](../macos/none.json)",
    "[b](Token%20Reference.md#gone)",
    "[c](#gone)",
  ];
  assert.deepEqual(
    problems(bad.join("\n")).map((problem) => problem.split(" in ")[0]),
    ["1: no note", "2: no heading", "3: no note", "4: no file", "5: no heading", "6: no heading"],
  );
});

test("the checker reads the real token file", () => {
  const file = new URL("../macos/tokens.json", import.meta.url);
  assert.ok(readTokens(JSON.parse(readFileSync(file, "utf8"))).names.has("color.glass.80"));
});
