import type { Metadata } from "next";
import "leaflet/dist/leaflet.css";
import "@/src/styles/globals.css";
import { Noto_Sans_JP, Space_Grotesk, Zen_Kaku_Gothic_New } from "next/font/google";
import { SnowCanvas } from "@/src/components/snow/SnowCanvas";

const bodyFont = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap"
});

const headingFont = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  variable: "--font-heading",
  display: "swap"
});

const accentFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-accent",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Snow Memory LP",
  description: "思い出を、雪と立体で刻む。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${bodyFont.variable} ${headingFont.variable} ${accentFont.variable} bg-base text-surface`}>
        <SnowCanvas />
        {children}
      </body>
    </html>
  );
}
