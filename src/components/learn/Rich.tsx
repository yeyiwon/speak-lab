"use client";

import { createContext, useContext, useState } from "react";
import { parseRich } from "@/lib/learn";

/** true while "핵심어 가리기" is on. */
export const HideCtx = createContext(false);

export function Rich({ text }: { text: string }) {
  const hide = useContext(HideCtx);
  return parseRich(text).map((p, i) => (p.hi ? hide ? <Mask key={i} text={p.t} /> : <mark key={i}>{p.t}</mark> : <span key={i}>{p.t}</span>));
}

/** A covered key phrase: tap to check it. */
function Mask({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  if (open) return <mark>{text}</mark>;
  return (
    <button type="button" className="mask" aria-label="가린 핵심어 확인" onClick={() => setOpen(true)}>
      <span aria-hidden>{text}</span>
    </button>
  );
}
