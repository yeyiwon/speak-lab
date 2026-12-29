"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { SlidePill } from "./SlidePill";
import { useData } from "@/lib/data/store";
import { Icon, type IconName } from "./Icon";
import { Onboarding } from "./Onboarding";

const NAV: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "오늘", icon: "today" },
  { href: "/learn", label: "배우기", icon: "book" },
  { href: "/sentences", label: "문장", icon: "cards" },
  { href: "/studio", label: "실전", icon: "mic" },
  { href: "/review", label: "복습", icon: "review" },
  { href: "/progress", label: "기록", icon: "chart" },
];
const LECTURES = { href: "/library", label: "강의", icon: "library" };

/** Speech-bubble mascot. */
export function Mascot({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M20 4c9.4 0 16 5.8 16 13.6S29.4 31.200 20 31.200c-1.500 0-3-.1-4.300-.4L8.500 36c-.9.6-2-.1-1.800-1.200l1-6.300C5.300 26 4 22.200 4 17.600 4 9.800 10.600 4 20 4z" fill="var(--main)" />
      <circle cx="14.500" cy="16.500" r="2.200" fill="#fff" />
      <circle cx="25.500" cy="16.500" r="2.200" fill="#fff" />
      <path d="M15.500 21.500c1.200 2.200 2.700 3.200 4.500 3.200s3.300-1 4.500-3.200z" fill="var(--pen)" />
    </svg>
  );
}

const FocusCtx = createContext<(on: boolean) => void>(() => {});
/** Hide all chrome while the learner is speaking. */
export const useFocusMode = () => useContext(FocusCtx);

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [focus, setFocus] = useState(false);
  const { ready, error, data } = useData();
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <MotionConfig reducedMotion="user">
    <FocusCtx.Provider value={setFocus}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 btn">
        본문으로 건너뛰기
      </a>
      {!focus && (
        <header className="sticky top-0 z-30 border-b border-line bg-white">
          <div className="mx-auto flex h-[calc(var(--header)-1px)] max-w-[1180px] items-center justify-between gap-3 px-4 sm:px-8">
            <Link href="/" className="mascot font-round flex items-center gap-2 text-[1.35rem]">
              <Mascot size={36} />
              SPEAK LAB
            </Link>
            <div className="flex items-center gap-1">
              <nav aria-label="주요 메뉴" className="relative hidden rounded-full bg-soft p-1 md:flex">
                <SlidePill active={path} className="rounded-full bg-main" />
                {[...NAV, LECTURES].map((n) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className={`relative flex min-h-[42px] items-center rounded-full px-3 text-[0.95rem] font-semibold transition-colors lg:px-4 ${isActive(n.href) ? "text-white" : "text-ink-muted hover:text-ink"}`}
                  >
                    <span className="relative">{n.label}</span>
                  </Link>
                ))}
              </nav>
              <Link href="/library" className="btn btn-ghost !px-3 !text-sm md:hidden" aria-current={isActive("/library") ? "page" : undefined}>
                <Icon name="library" size={18} /> 강의
              </Link>
              <Link href="/settings" className="icon-btn" aria-label="설정" aria-current={isActive("/settings") ? "page" : undefined}>
                <Icon name="settings" />
              </Link>
            </div>
          </div>
        </header>
      )}

        <main id="main" className={focus ? "min-h-dvh" : "min-h-[calc(100dvh-var(--header))] pb-12"}>
          {error ? (
            <div className="mx-auto max-w-lg p-8">
              <div className="clay p-6">
                <h1 className="text-xl">저장소를 열 수 없어요</h1>
                <p className="mt-2 text-ink-muted">{error}</p>
                <p className="mt-2 text-sm text-ink-muted">시크릿 모드나 저장공간 차단 설정에서는 학습 기록이 저장되지 않을 수 있습니다.</p>
              </div>
            </div>
          ) : (
            <>
              {!ready && (
                <div className="grid min-h-[60dvh] place-items-center" role="status" aria-live="polite">
                  <div className="clay-sm flex items-center gap-3 px-5 py-3 text-sm font-bold">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-main" />
                    학습 기록 불러오는 중
                  </div>
                </div>
              )}
              {/* Pages render nothing until local data is loaded; keeping them mounted lets Next validate navigation. */}
              {children}
            </>
          )}
        </main>
      {!focus && (
        <footer className="mx-auto max-w-[1180px] px-4 pb-32 pt-2 text-sm text-ink-muted sm:px-8 md:pb-10">
          개인 학습 도구입니다. 시계토끼, ETS, YBM과 제휴되지 않은 비공식 서비스입니다.
        </footer>
      )}

      {!focus && (
        <nav
          aria-label="주요 메뉴"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-2 pt-1.5 md:hidden"
          style={{ paddingBottom: "max(6px, env(safe-area-inset-bottom))" }}
        >
          <div className="relative mx-auto flex max-w-lg">
            <SlidePill active={path} className="rounded-2xl bg-tint" />
            {NAV.map((n) => {
              const active = isActive(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-semibold transition-colors ${active ? "text-main" : "text-ink-muted"}`}
                >
                  <Icon name={n.icon} size={21} className="relative" />
                  <span className="relative">{n.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      {ready && data && !data.settings.onboarded && <Onboarding />}
    </FocusCtx.Provider>
    </MotionConfig>
  );
}
