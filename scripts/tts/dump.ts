// Collects every bundled English text that should have a native recording.
import { writeFileSync } from "node:fs";
import { QUESTION_SETS } from "../../src/content/questions";
import { SEED_SENTENCES, SEED_SENTENCES_V2, SEED_SENTENCES_V3, SEED_SENTENCES_V4, SEED_SENTENCES_V5, SEED_SENTENCES_V6 } from "../../src/content/sentences";
import { PARAGRAPHS } from "../../src/content/lessons";
import { plain } from "../../src/lib/learn";

const texts = new Set<string>();
for (const s of [...SEED_SENTENCES, ...SEED_SENTENCES_V2, ...SEED_SENTENCES_V3, ...SEED_SENTENCES_V4, ...SEED_SENTENCES_V5, ...SEED_SENTENCES_V6]) texts.add(s.en);
for (const set of QUESTION_SETS)
  for (const q of set.questions) {
    if (set.part === 3 || set.part === 4) texts.add(q.prompt);
    if (q.sample) texts.add(q.sample);
  }
// 배우기: examples, drills, figures
for (const p of PARAGRAPHS) {
  for (const e of p.ex ?? []) texts.add(plain(e.en));
  for (const d of p.drills) if (d.en) texts.add(d.en);
  if (p.fig?.k === "stress") for (const w of p.fig.items) texts.add(w.word);
  if (p.fig?.k === "tone") for (const l of p.fig.lines) texts.add(l.map((c) => c[0]).join(" "));
}
writeFileSync(new URL("./texts.json", import.meta.url), JSON.stringify([...texts], null, 1));
console.log(texts.size, "texts");
