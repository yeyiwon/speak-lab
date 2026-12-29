import { BASIC_UNITS } from "./basics";
import { SPEAKING_UNITS } from "./speaking";

export type { Drill, Figure, Paragraph, Unit } from "./types";
export const UNITS = [...BASIC_UNITS, ...SPEAKING_UNITS];
export const PARAGRAPHS = UNITS.flatMap((u) => u.paragraphs.map((p) => ({ ...p, unit: u })));
