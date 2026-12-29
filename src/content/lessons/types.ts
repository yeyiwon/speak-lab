import type { SceneId } from "../questions";

/**
 * Lesson content model. Every lesson, example and drill is written for SPEAK LAB.
 * `==phrase==` marks a key phrase: highlighted on screen, hidden by "핵심어 가리기".
 */
export type Figure =
  | { k: "flow"; items: [title: string, desc?: string][] }
  | { k: "time"; items: [label: string, sec: number, desc?: string][] }
  | { k: "tone"; lines: [chunk: string, dir: "up" | "down" | "flat"][][] }
  | { k: "stress"; items: { word: string; syl: string[]; on: number; ko: string }[] }
  | { k: "scene"; scene: SceneId; spots: [x: number, y: number, label: string][] }
  | { k: "fix"; items: [wrong: string, right: string, why: string][] };

/** One practice card. `en` = something to say aloud (has audio); `ans` = a Korean recall answer. */
export interface Drill {
  q: string;
  read?: true; // reading practice: show `en` from the start instead of hiding it
  en?: string;
  ans?: string;
  tip?: string;
}

export interface Paragraph {
  id: string; // stored in the learner's notebook: never rename or reuse
  title: string;
  key: string;
  easy: { lead: string; text: string[] };
  fig?: Figure;
  body?: string[];
  table?: { head: string[]; rows: string[][] };
  ex?: { en: string; ko: string }[];
  deep?: { label: string; items: string[] };
  drills: Drill[]; // stored by position: append only
}

export interface Unit {
  id: string;
  part?: 1 | 2 | 3 | 4 | 5;
  title: string;
  short: string;
  intro: string;
  paragraphs: Paragraph[];
  sources?: { label: string; url: string }[];
}
