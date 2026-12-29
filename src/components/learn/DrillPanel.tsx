"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Mascot } from "@/components/AppShell";
import { Icon } from "@/components/Icon";
import type { Drill } from "@/content/lessons";
import { speak, stopSpeaking } from "@/lib/audio/sound";
import { useData } from "@/lib/data/store";
import { markDrill } from "@/lib/learn";

export interface DrillItem {
  key: string;
  drill: Drill;
}

/** One card at a time: say it aloud, check, mark. Misses collect on the 복습 page. */
export function DrillPanel({ title, items }: { title: string; items: DrillItem[] }) {
  const { data, actions } = useData();
  const result = data?.settings.learnDrills;
  const [i, setI] = useState(() => Math.max(0, items.findIndex((x) => !result?.done.includes(x.key))));
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false); // narrow screens only
  const item = items[i];
  const said = items.filter((x) => result?.done.includes(x.key)).length;

  function go(n: number) {
    stopSpeaking();
    setShown(false);
    setI(n);
  }
  function mark(ok: boolean) {
    actions.updateSettings({ learnDrills: markDrill(result, item.key, ok) });
    go(i + 1);
  }

  const visible = item && (shown || item.drill.read);
  return (
    <div className="clay overflow-hidden">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex min-h-[54px] w-full items-center justify-between gap-3 px-5 font-semibold lg:hidden ${open ? "" : "bg-tint text-main"}`}
      >
        {title}
        <span className="num flex items-center gap-2 text-sm">
          {said}/{items.length}
          <Icon name="chev" size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </span>
      </button>
      <div className={`${open ? "block" : "hidden"} px-5 pb-5 lg:block lg:pt-5`}>
        <div className="hidden items-center justify-between lg:flex">
          <p className="font-semibold">{title}</p>
          <span className="num text-sm font-semibold text-ink-muted">
            {said}/{items.length}
          </span>
        </div>
        <div className="mt-1 flex gap-1.5 lg:mt-3" role="group" aria-label="연습 고르기">
          {items.map((x, n) => (
            <button
              key={x.key}
              type="button"
              aria-label={`${n + 1}번 연습${result?.done.includes(x.key) ? ", 말했어요" : result?.stuck.includes(x.key) ? ", 막혔어요" : ""}`}
              aria-current={n === i ? "step" : undefined}
              onClick={() => go(n)}
              className="flex h-8 min-w-0 flex-1 items-center"
            >
              <span className={`h-2 w-full overflow-hidden rounded-full bg-line ${n === i ? "outline-2 outline-offset-2 outline-main" : ""}`}>
                <motion.span
                  className={`block h-full origin-left rounded-full ${result?.stuck.includes(x.key) ? "bg-rec" : "bg-main"}`}
                  initial={false}
                  animate={{ scaleX: result?.done.includes(x.key) || result?.stuck.includes(x.key) ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
        {item ? (
          <motion.div key={item.key} className="mt-3" initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} transition={{ duration: 0.18, ease: "easeOut" }}>
            <p className="text-[1.05rem] font-semibold leading-relaxed">{item.drill.q}</p>
            <div aria-live="polite">
              {visible && (
                <motion.div className="clay-sunk mt-3 p-4" initial={item.drill.read ? false : { opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 28 }}>
                  {item.drill.en && (
                    <div className="flex items-start justify-between gap-2">
                      <p lang="en" className="text-[1.1rem] font-semibold leading-relaxed">
                        {item.drill.en}
                      </p>
                      <button type="button" className="icon-btn -mr-2 -mt-2 text-main" aria-label="원어민 발음 듣기" onClick={() => speak(item.drill.en!)}>
                        <Icon name="speaker" size={20} />
                      </button>
                    </div>
                  )}
                  {item.drill.ans && <p className="leading-relaxed">{item.drill.ans}</p>}
                  {item.drill.tip && <p className="mt-2 text-sm text-ink-muted">{item.drill.tip}</p>}
                </motion.div>
              )}
            </div>
            {visible ? (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button type="button" className="btn" onClick={() => mark(false)}>
                  막혔어요
                </button>
                <button type="button" className="btn btn-primary" onClick={() => mark(true)}>
                  말했어요
                </button>
              </div>
            ) : (
              <button type="button" className="btn btn-primary mt-4 w-full" onClick={() => setShown(true)}>
                말해 보고 답 확인
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div key="end" className="mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.div className="mb-2 w-fit" initial={{ scale: 0.4, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 380, damping: 11 }}>
              <Mascot size={52} />
            </motion.div>
            <p className="font-semibold">여기까지 모두 말해 봤어요.</p>
            <p className="mt-1 text-sm text-ink-muted">막힌 연습은 복습에 모아 뒀어요.</p>
            <button type="button" className="btn mt-4 w-full" onClick={() => go(0)}>
              <Icon name="retry" size={16} /> 처음부터 다시
            </button>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </div>
  );
}
