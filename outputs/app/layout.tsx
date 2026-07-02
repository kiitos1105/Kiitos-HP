import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { baseUrl } from "./site-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Kiitos | つくるを、もっと楽しく。",
    template: "%s | Kiitos",
  },
  description:
    "Kiitos公式ホームページ。映像制作・動画編集・SNS運用・クリエイティブ制作・Kiitos Work Roomを通して、企業・クリエイター・個人事業主の挑戦を支えます。",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Kiitos | つくるを、もっと楽しく。",
    description:
      "企業としての信用向上、問い合わせ、制作依頼、Kiitos Work Roomへの導線を備えたKiitos公式ホームページ。",
    url: baseUrl,
    siteName: "Kiitos",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kiitos | つくるを、もっと楽しく。",
    description:
      "映像制作・動画編集・SNS運用・クリエイティブ制作を通して、挑戦する人の背中を押します。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body className={`${inter.variable} bg-white font-sans text-neutral-950 antialiased`}>
        {children}
      </body>
    </html>
  );
}
