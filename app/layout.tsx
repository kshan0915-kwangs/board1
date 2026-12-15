import type { Metadata } from "next";
import { Noto_Serif_KR } from "next/font/google";
import "./globals.css";

// 세리프 강조 글꼴 (굵기 조절 가능한 버전)
const notoSerif = Noto_Serif_KR({
  subsets: ["latin"],
  variable: "--font-noto-serif",
});

export const metadata: Metadata = {
  title: "우리집 한마디 보드",
  description: "가족과 방문자가 한마디를 남기는 보드",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={notoSerif.variable}>
      <head>
        {/* 본문 글꼴 Pretendard (Google Fonts 에 없어서 CDN 으로 불러옴) */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
