/** 배우기 drill results. A drill key is `${paragraphId}:${index}`. */
export interface LearnDrills {
  done: string[];
  stuck: string[];
}

export const drillKey = (paragraphId: string, i: number) => `${paragraphId}:${i}`;

/** Record one answer: a drill is either done or stuck, never both. */
export function markDrill(d: LearnDrills | undefined, key: string, said: boolean): LearnDrills {
  const done = (d?.done ?? []).filter((k) => k !== key);
  const stuck = (d?.stuck ?? []).filter((k) => k !== key);
  (said ? done : stuck).push(key);
  return { done, stuck };
}

export interface RichPart {
  t: string;
  hi: boolean;
}

/** Split `==key phrase==` markup. */
export function parseRich(text: string): RichPart[] {
  return text
    .split("==")
    .map((t, i) => ({ t, hi: i % 2 === 1 }))
    .filter((p) => p.t);
}

/** Lesson example → text to read aloud (no markup, no pause slashes). */
export const plain = (text: string) => text.replaceAll("==", "").replace(/ \/ /g, " ");
