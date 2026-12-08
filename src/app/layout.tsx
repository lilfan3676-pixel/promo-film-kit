import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "宣傳影片產生器",
  description: "放上標誌、三張截圖和文案，在瀏覽器裡做出 17 秒、每秒 60 格的 App 宣傳影片。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
