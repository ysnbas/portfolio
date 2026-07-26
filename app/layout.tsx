import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Yasin Baş — Senior Frontend Developer",
  description:
    "Senior Frontend Developer with 4+ years of experience building scalable, high-performance web applications with React and Next.js, focused on monorepo architecture, BFF patterns and enterprise authentication.",
  authors: [{ name: "Yasin Baş" }],
  keywords: [
    "Yasin Baş",
    "Senior Frontend Developer",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Monorepo",
    "Istanbul",
  ],
  openGraph: {
    title: "Yasin Baş — Senior Frontend Developer",
    description:
      "4+ years building scalable web apps with React & Next.js — monorepo architecture, BFF patterns and enterprise auth.",
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: "Yasin Baş",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yasin Baş — Senior Frontend Developer",
    description:
      "4+ years building scalable web apps with React & Next.js — monorepo architecture, BFF patterns and enterprise auth.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
