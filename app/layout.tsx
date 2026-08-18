import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "../components/BottomNav";

export const metadata: Metadata = {
  title: "AI 전주 뚜벅이 여행",
  description: "버스와 도보만으로 가장 효율적인 전주 여행 동선을 AI가 추천해줘요",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <div className="page-container">{children}</div>
        <BottomNav />
      </body>
    </html>
  );
}
