"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { SlidePill } from "@/components/SlidePill";
import { DrillPanel } from "@/components/learn/DrillPanel";
import { Fig, Listen } from "@/components/learn/Figures";
import { HideCtx, Rich } from "@/components/learn/Rich";
import { Icon } from "@/components/Icon";
import { Page } from "@/components/ui";
import { UNITS, type Paragraph, type Unit } from "@/content/lessons";
import { useData } from "@/lib/data/store";
import { drillKey, plain } from "@/lib/learn";

/** Lecture with per-part chapters, linked at the end of each part unit. */
const CHAPTER_LECTURE = "yt-ZjD5JSezau8";

export default function LearnPage() {
  return (
    <Suspense>
      <Learn />
    </Suspense>
  );
}

function Learn() {
  const { data, actions } = useData();
  const asked = useSearchParams().get("u");
  const [hide, setHide] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const saved = data?.settings.learnUnit;
  const ready = !!data;
  const unit = UNITS.find((u) => u.id === (asked ?? saved)) ?? UNITS[0];

  useEffect(() => {
    if (!ready) return;
    if (saved !== unit.id) actions.updateSettings({ learnUnit: unit.id });
    const on = rail.current?.querySelector<HTMLElement>("[aria-current]");
    if (on && rail.current) rail.current.scrollLeft = on.offsetLeft - 20;
    // Only when the unit changes: saving must not re-trigger this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, unit.id]);

  if (!data) return null;
  const done = data.settings.learnDrills?.done ?? [];
  const keys = (u: Unit) => u.paragraphs.flatMap((p) => p.drills.map((_, i) => drillKey(p.id, i)));
  const said = (u: Unit) => keys(u).filter((k) => done.includes(k)).length;
  const at = UNITS.indexOf(unit);
  const easy = !!data.settings.learnEasy;
  const chapter = unit.part && data.materials.find((m) => m.id === CHAPTER_LECTURE)?.chapters?.find((c) => c.part === unit.part);

  return (
    <HideCtx.Provider value={hide}>
      <div className="sticky top-[var(--header)] z-20 border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1180px] items-center gap-2 px-4 py-2 sm:px-8">
          <nav ref={rail} aria-label="단원" className="no-scrollbar relative flex min-w-0 flex-1 gap-0.5 overflow-x-auto">
            <SlidePill active={unit.id} className="rounded-full bg-tint" />
            {UNITS.map((u) => {
              const full = said(u) === keys(u).length;
              return (
                <Link
                  key={u.id}
                  href={`/learn?u=${u.id}`}
                  aria-current={u === unit ? "page" : undefined}
                  className={`relative flex min-h-[44px] shrink-0 items-center gap-1 rounded-full px-3 text-[0.94rem] font-semibold transition-colors ${u === unit ? "text-main" : "text-ink-muted hover:text-ink"}`}
                >
                  <span className="relative">{u.short}</span>
                  {full && <Icon name="check" size={15} className="relative" aria-label="모두 말함" />}
                </Link>
              );
            })}
          </nav>
          <button type="button" className="btn shrink-0 !px-3.5 !text-sm" aria-pressed={hide} onClick={() => setHide((v) => !v)}>
            핵심어 {hide ? "보기" : "가리기"}
          </button>
        </div>
      </div>

      <Page key={unit.id} wide>
        <header className="grid gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <h1 className="text-[2.1rem] sm:text-[2.8rem]">{unit.title}</h1>
            <p className="mt-2 max-w-[60ch] text-[1.05rem] text-ink-muted">{unit.intro}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end lg:justify-end">
            <button
              type="button"
              role="switch"
              aria-checked={easy}
              className="flex min-h-[44px] items-center gap-2.5 font-semibold"
              onClick={() => actions.updateSettings({ learnEasy: !easy })}
            >
              쉬운 설명 모두 보기
              <span className={`relative h-7 w-12 rounded-full transition-colors ${easy ? "bg-main" : "bg-dash"}`}>
                <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-[left] ${easy ? "left-6" : "left-1"}`} />
              </span>
            </button>
            <p className="num text-sm text-ink-muted">
              말해 본 연습 {said(unit)}/{keys(unit).length}
            </p>
          </div>
        </header>

        <nav aria-label="이 단원의 내용" className="mt-6 flex flex-wrap gap-2 pb-8">
          {unit.paragraphs.map((p) => (
            <a key={p.id} href={`#${p.id}`} className="flex min-h-[40px] items-center rounded-full bg-soft px-4 text-[0.94rem] font-semibold hover:bg-tint hover:text-main">
              {p.title}
            </a>
          ))}
        </nav>

        {unit.paragraphs.map((p) => (
          <Section key={p.id} p={p} easy={easy} />
        ))}

        <footer className="border-t border-line pt-8">
          {(unit.part || unit.sources) && (
            <div className="flex flex-wrap items-center gap-2">
              {unit.part && (
                <Link href={`/studio?part=${unit.part}`} className="btn btn-primary">
                  <Icon name="mic" size={18} /> Part {unit.part} 실전 연습
                </Link>
              )}
              {chapter && (
                <Link href={`/library?open=${CHAPTER_LECTURE}&t=${chapter.t}`} className="btn">
                  <Icon name="play" size={14} /> 강의에서 Part {unit.part} 보기
                </Link>
              )}
            </div>
          )}
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            설명과 예문은 SPEAK LAB이 새로 쓴 연습용 자료이고 공식 모범 답안이 아니에요.
            {unit.sources && " 참고한 자료: "}
            {unit.sources?.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ", "}
                <a href={s.url} target="_blank" rel="noreferrer" className="font-semibold text-main underline underline-offset-2">
                  {s.label}
                </a>
              </span>
            ))}
          </p>
          <div className="mt-8 flex justify-between gap-3">
            {at > 0 ? <Neighbor u={UNITS[at - 1]} label="이전 단원" /> : <span />}
            {at < UNITS.length - 1 && <Neighbor u={UNITS[at + 1]} label="다음 단원" next />}
          </div>
        </footer>
      </Page>
    </HideCtx.Provider>
  );
}

function Neighbor({ u, label, next = false }: { u: Unit; label: string; next?: boolean }) {
  return (
    <Link href={`/learn?u=${u.id}`} className={`grid max-w-[48%] rounded-[18px] px-5 py-3.5 ${next ? "bg-tint text-right" : "hover:bg-soft"}`}>
      <span className="text-sm text-ink-muted">{label}</span>
      <span className="font-semibold">{u.title}</span>
    </Link>
  );
}

function Section({ p, easy }: { p: Paragraph; easy: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.15 });
  return (
    <section ref={ref} id={p.id} aria-labelledby={`${p.id}-h`} className={`sweep ${seen ? "seen" : ""} grid gap-x-10 gap-y-6 border-t border-line py-9 lg:grid-cols-[minmax(0,1fr)_340px]`}>
      <div className="min-w-0">
        <h2 id={`${p.id}-h`} className="text-[1.55rem] sm:text-[1.7rem]">
          {p.title}
        </h2>
        <p className="mt-3 rounded-[18px] bg-tint px-5 py-3.5 text-[1.08rem] font-semibold leading-relaxed">{p.key}</p>

        {p.fig && (
          <div className="mt-6">
            <Fig fig={p.fig} />
          </div>
        )}

        {p.table && (
          <div className="mt-6 overflow-x-auto rounded-[18px] border border-line">
            <table className="lesson-table">
              <thead>
                <tr>
                  {p.table.head.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.table.rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) => (
                      <td key={i}>
                        <Rich text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {p.body && (
          <ul className="mt-5 grid gap-2 leading-relaxed">
            {p.body.map((b) => (
              <li key={b}>
                <Rich text={b} />
              </li>
            ))}
          </ul>
        )}

        {p.ex && (
          <ul className="mt-6 grid gap-1 rounded-[18px] border border-line py-2">
            {p.ex.map((e) => (
              <li key={e.en} className="flex items-start justify-between gap-2 py-2 pl-5 pr-2">
                <div>
                  <p lang="en" className="text-[1.08rem] font-medium leading-relaxed">
                    <Rich text={e.en} />
                  </p>
                  <p className="text-[0.94rem] text-ink-muted">{e.ko}</p>
                </div>
                <Listen text={plain(e.en)} />
              </li>
            ))}
          </ul>
        )}

        {/* key: the global switch re-applies to every block, while each one can still be toggled alone */}
        <details key={String(easy)} className="easy mt-6 rounded-[18px] border border-line" open={easy}>
          <summary>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-ink-muted">쉬운 설명</span>
              <span className="block text-[1.05rem] font-semibold leading-relaxed">{p.easy.lead}</span>
            </span>
            <Icon name="chev" size={20} className="shrink-0 text-main" />
          </summary>
          <div className="grid gap-3 px-5 pb-5 pt-1 leading-relaxed">
            {p.easy.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </details>

        {p.deep && (
          <details className="easy mt-3 rounded-[18px] bg-soft">
            <summary className="font-semibold">
              <span className="flex-1">{p.deep.label}</span>
              <Icon name="chev" size={20} className="shrink-0 text-main" />
            </summary>
            <div className="grid gap-2 px-5 pb-5 leading-relaxed">
              {p.deep.items.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </details>
        )}
      </div>

      <aside className="lg:sticky lg:top-[calc(var(--header)+80px)] lg:self-start" aria-label={`${p.title} 말하기 연습`}>
        <DrillPanel title="바로 말해 보기" items={p.drills.map((drill, i) => ({ key: drillKey(p.id, i), drill }))} />
      </aside>
    </section>
  );
}
