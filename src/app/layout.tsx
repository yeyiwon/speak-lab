import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/AppShell";
import { DataProvider } from "@/lib/data/store";
import "./globals.css";


export const metadata: Metadata = {
  title: "SPEAK LAB — 토익스피킹 데일리 트레이닝",
  description: "파트별 배우기, 만능문장 암기, 실전 타이머 녹음까지. 로컬에 저장되는 토익스피킹 학습 도구.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="antialiased">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- root layout, so it applies to every page */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=swap" />
      </head>
      <body>
        <DataProvider>
          <AppShell>{children}</AppShell>
        </DataProvider>
      </body>
    </html>
  );
}
