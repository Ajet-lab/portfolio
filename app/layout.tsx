import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/lib/data";
import "./globals.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
const title = `${site.name} | ${site.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url), title, description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title, description: site.description, url: site.url, type: "website", siteName: site.name },
  twitter: { card: "summary", title, description: site.description },
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#14161a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
