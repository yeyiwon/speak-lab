"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/Icon";
import { Scene } from "@/components/studio/Scene";
import type { Figure } from "@/content/lessons";
import { speak } from "@/lib/audio/sound";

const TONE = { up: "M2 15C10 15 14 12 22 4", down: "M2 4C10 4 14 8 22 16", flat: "M2 10H22" };
const TONE_KO = { up: "올려요", down: "내려요", flat: "유지해요" };
const BAR = ["bg-main text-white", "bg-main/25", "bg-main/45", "bg-main/15", "bg-main/35"];

const POP = { type: "spring", stiffness: 420, damping: 24 } as const;
/** Plays once, when the figure scrolls into view; children follow in order. */
const reveal = (gap: number) => ({ initial: "off", whileInView: "on", viewport: { once: true, amount: 0.4 }, transition: { staggerChildren: gap } }) as const;

export function Fig({ fig }: { fig: Figure }) {
  switch (fig.k) {
    case "flow":
      return (
        <motion.ol {...reveal(0.1)} className="grid gap-2 sm:auto-cols-fr sm:grid-flow-col">
          {fig.items.map(([t, d], i) => (
            <motion.li key={t} variants={{ off: { opacity: 0, y: 14 }, on: { opacity: 1, y: 0, transition: POP } }} className="clay-sunk flex gap-3 p-4 sm:flex-col sm:gap-1.5">
              <span className="font-round text-main">{i + 1}</span>
              <span>
                <span className="block font-semibold leading-snug">{t}</span>
                {d && <span className="mt-0.5 block text-sm leading-relaxed text-ink-muted">{d}</span>}
              </span>
            </motion.li>
          ))}
        </motion.ol>
      );
    case "time": {
      const total = fig.items.reduce((s, x) => s + x[1], 0);
      return (
        <div>
          <motion.div {...reveal(0.22)} className="flex h-12 gap-1 overflow-hidden rounded-2xl" aria-hidden>
            {fig.items.map(([t, s], i) => (
              <motion.span key={t} variants={{ off: { scaleX: 0 }, on: { scaleX: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } } }} className={`num grid origin-left min-w-0 place-items-center text-sm font-semibold ${BAR[i % BAR.length]}`} style={{ flex: s }}>
                {s / total > 0.06 ? s : ""}
              </motion.span>
            ))}
          </motion.div>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-[0.95rem]">
            {fig.items.map(([t, s, d], i) => (
              <li key={t} className="flex items-center gap-2">
                <span className={`h-3 w-3 shrink-0 rounded ${BAR[i % BAR.length]}`} aria-hidden />
                <span className="font-semibold">{t}</span>
                <span className="num text-ink-muted">
                  {s}초{d ? `, ${d}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    }
    case "tone":
      return (
        <motion.ul {...reveal(0.35)} className="grid gap-2">
          {fig.lines.map((l) => {
            const text = l.map((c) => c[0]).join(" ");
            return (
              <motion.li key={text} variants={{ on: { transition: { staggerChildren: 0.3 } } }} className="clay-sunk flex items-center gap-2 py-2 pl-5 pr-2">
                <span lang="en" className="flex flex-1 flex-wrap items-center gap-x-4 gap-y-1 text-[1.05rem] font-semibold">
                  {l.map(([t, dir]) => (
                    <span key={t} className="inline-flex items-center gap-1.5">
                      {t}
                      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={dir === "up" ? "text-rec" : "text-main"} role="img" aria-label={TONE_KO[dir]}>
                        <motion.path d={TONE[dir]} variants={{ off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1, transition: { duration: 0.45, ease: "easeOut", opacity: { duration: 0.01 } } } }} />
                      </svg>
                    </span>
                  ))}
                </span>
                <Listen text={text} />
              </motion.li>
            );
          })}
        </motion.ul>
      );
    case "stress":
      return (
        <motion.ul {...reveal(0.1)} className="grid gap-2 sm:grid-cols-2">
          {fig.items.map((w) => (
            <li key={w.word} className="clay-sunk flex items-center justify-between gap-2 py-3 pl-5 pr-2">
              <span>
                <span lang="en" className="flex items-end gap-1" aria-label={`${w.word}, ${w.on + 1}번째 음절에 강세`}>
                  {w.syl.map((s, i) => (
                    <span key={i} className="flex flex-col items-center gap-1">
                      <motion.span
                        variants={{ off: { scale: i === w.on ? 0.3 : 1 }, on: { scale: 1, transition: { type: "spring", stiffness: 500, damping: 12 } } }}
                        className={`rounded-full ${i === w.on ? "h-4 w-4 bg-main" : "h-2 w-2 bg-dash"}`}
                      />
                      <span className={i === w.on ? "text-lg font-bold leading-tight text-main" : "leading-tight"}>{s}</span>
                    </span>
                  ))}
                </span>
                <span className="mt-1 block text-sm text-ink-muted">{w.ko}</span>
              </span>
              <Listen text={w.word} />
            </li>
          ))}
        </motion.ul>
      );
    case "scene":
      return (
        <motion.div {...reveal(0.25)} className="relative max-w-xl">
          <Scene id={fig.scene} />
          {fig.spots.map(([x, y, label]) => (
            <motion.span
              key={label}
              variants={{ off: { scale: 0, opacity: 0, x: "-50%", y: "-50%" }, on: { scale: 1, opacity: 1, x: "-50%", y: "-50%", transition: POP } }}
              className="absolute whitespace-nowrap rounded-full border border-line bg-white px-3 py-0.5 text-[0.82rem] font-semibold"
              style={{ left: `${x / 4}%`, top: `${y / 2.6}%` }}
            >
              {label}
            </motion.span>
          ))}
        </motion.div>
      );
    case "fix":
      return (
        <ul className="overflow-hidden rounded-[18px] border border-line">
          {fig.items.map(([bad, good, why]) => (
            <li key={bad} className="grid gap-x-4 gap-y-1 border-t border-line px-5 py-3.5 first:border-t-0 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
              <span lang="en" className="text-ink-muted line-through decoration-rec">
                {bad}
              </span>
              <span lang="en" className="font-semibold text-ok">
                {good}
              </span>
              <span className="text-sm text-ink-muted sm:w-36">{why}</span>
            </li>
          ))}
        </ul>
      );
  }
}

export function Listen({ text }: { text: string }) {
  return (
    <button type="button" className="icon-btn text-main" aria-label={`발음 듣기: ${text}`} onClick={() => speak(text)}>
      <Icon name="speaker" size={20} />
    </button>
  );
}
