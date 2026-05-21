import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://anohito-yohou.vercel.app"),
  title: {
    default: "あの人予報 | 今日の恋の空気をそっと予報",
    template: "%s | あの人予報",
  },
  description:
    "返信待ちや曖昧な恋の空気を、天気予報と恋みくじみたいに楽しめる日系かわいいエンタメ診断。",
  keywords: ["恋愛診断", "恋みくじ", "片思い", "返信待ち", "あの人予報", "恋愛占い"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "あの人予報",
    description: "今日、あの人は私を好きになる？恋の空気をそっと予報します。",
    url: "/",
    siteName: "あの人予報",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "あの人予報",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "あの人予報",
    description: "今日、あの人は私を好きになる？恋の空気をそっと予報します。",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
