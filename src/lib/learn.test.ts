// Run: npm test
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { markDrill, parseRich, plain } from "./learn.ts";

test("markDrill moves a drill between stuck and done without duplicates", () => {
  let d = markDrill(undefined, "a:0", false);
  assert.deepEqual(d, { done: [], stuck: ["a:0"] });
  d = markDrill(markDrill(d, "a:0", true), "a:0", true);
  assert.deepEqual(d, { done: ["a:0"], stuck: [] });
});

test("rich text splits key phrases and reads aloud cleanly", () => {
  assert.deepEqual(parseRich("==at== noon"), [{ t: "at", hi: true }, { t: " noon", hi: false }]);
  assert.equal(plain("After lunch, ==/== we ==will== go."), "After lunch, we will go.");
});

test("lesson content: balanced highlights, unique ids, a playable answer in every drill", () => {
  const src = ["basics", "speaking"].map((f) => readFileSync(new URL(`../content/lessons/${f}.ts`, import.meta.url), "utf8")).join("\n");
  for (const [s] of src.matchAll(/"(?:[^"\\]|\\.)*"/g)) assert.equal(s.split("==").length % 2, 1, `unbalanced ==: ${s}`);
  const ids = [...src.matchAll(/^\s+id: "([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [row] of src.matchAll(/^.*\bq: ".*$/gm)) assert.match(row, /\b(en|ans): "/);
});
