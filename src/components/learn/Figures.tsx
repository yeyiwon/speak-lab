"use client";

import { Icon } from "@/components/Icon";
import { Scene } from "@/components/studio/Scene";
import type { Figure } from "@/content/lessons";
import { speak } from "@/lib/audio/sound";

const TONE = { up: "M2 15C10 15 14 12 22 4", down: "M2 4C10 4 14 8 22 16", flat: "M2 10H22" };
const TONE_KO = { up: "올려요", down: "내려요", flat: "유지해요" };
const BAR = ["bg-main text-white", "bg-main/25", "bg-main/45", "bg-main/15", "bg-main/35"];

export function Fig({ fig }: { fig: Figure }) {
  switch (fig.k) {
    case "flow":
      return (
        <ol className="grid gap-2 sm:auto-cols-fr sm:grid-flow-col">
          {fig.items.map(([t, d], i) => (
            <li key={t} className="clay-sunk flex gap-3 p-4 sm:flex-col sm:gap-1.5">
              <span className="font-round text-main">{i + 1}</span>
              <span>
                <span className="block font-semibold leading-snug">{t}</span>
                {d && <span className="mt-0.5 block text-sm leading-relaxed text-ink-muted">{d}</span>}
              </span>
            </li>
          ))}
        </ol>
      );
    case "time": {
      const total = fig.items.reduce((s, x) => s + x[1], 0);
      return (
        <div>
          <div className="flex h-12 gap-1 overflow-hidden rounded-2xl" aria-hidden>
            {fig.items.map(([t, s], i) => (
              <span key={t} className={`num grid min-w-0 place-items-center text-sm font-semibold ${BAR[i % BAR.length]}`} style={{ flex: s }}>
                {s / total > 0.06 ? s : ""}
              </span>
            ))}
          </div>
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
        <ul className="grid gap-2">
          {fig.lines.map((l) => {
            const text = l.map((c) => c[0]).join(" ");
            return (
              <li key={text} className="clay-sunk flex items-center gap-2 py-2 pl-5 pr-2">
                <span lang="en" className="flex flex-1 flex-wrap items-center gap-x-4 gap-y-1 text-[1.05rem] font-semibold">
                  {l.map(([t, dir]) => (
                    <span key={t} className="inline-flex items-center gap-1.5">
                      {t}
                      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={dir === "up" ? "text-rec" : "text-main"} role="img" aria-label={TONE_KO[dir]}>
                        <path d={TONE[dir]} />
                      </svg>
                    </span>
                  ))}
                </span>
                <Listen text={text} />
              </li>
            );
          })}
        </ul>
      );
    case "stress":
      return (
        <ul className="grid gap-2 sm:grid-cols-2">
          {fig.items.map((w) => (
            <li key={w.word} className="clay-sunk flex items-center justify-between gap-2 py-3 pl-5 pr-2">
              <span>
                <span lang="en" className="flex items-end gap-1" aria-label={`${w.word}, ${w.on + 1}번째 음절에 강세`}>
                  {w.syl.map((s, i) => (
                    <span key={i} className="flex flex-col items-center gap-1">
                      <span className={`rounded-full ${i === w.on ? "h-4 w-4 bg-main" : "h-2 w-2 bg-dash"}`} />
                      <span className={i === w.on ? "text-lg font-bold leading-tight text-main" : "leading-tight"}>{s}</span>
                    </span>
                  ))}
                </span>
                <span className="mt-1 block text-sm text-ink-muted">{w.ko}</span>
              </span>
              <Listen text={w.word} />
            </li>
          ))}
        </ul>
      );
    case "scene":
      return (
        <div className="relative max-w-xl">
          <Scene id={fig.scene} />
          {fig.spots.map(([x, y, label]) => (
            <span
              key={label}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-line bg-white px-3 py-0.5 text-[0.82rem] font-semibold"
              style={{ left: `${x / 4}%`, top: `${y / 2.6}%` }}
            >
              {label}
            </span>
          ))}
        </div>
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
