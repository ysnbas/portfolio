import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Yasin Baş — Frontend Developer",
  description:
    "Frontend Developer with 4+ years of experience building scalable, high-performance web and mobile applications with React, Next.js and React Native.",
  authors: [{ name: "Yasin Baş" }],
  keywords: [
    "Yasin Baş",
    "Frontend Developer",
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "Istanbul",
  ],
  openGraph: {
    title: "Yasin Baş — Frontend Developer",
    description:
      "4+ years building scalable web & mobile apps with React, Next.js and React Native.",
    type: "profile",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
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
