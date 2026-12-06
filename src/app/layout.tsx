import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "../components/simulations/simulation-player.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SystemVerse — The World Behind Every Click",
  description:
    "Explore the engineering behind software, hardware, networks, cloud infrastructure, AI and distributed systems. An open-source visual engineering encyclopedia.",
  applicationName: "SystemVerse",
  keywords: [
    "System Design",
    "Software Engineering",
    "Distributed Systems",
    "Computer Science",
    "AI Engineering",
    "Open Source",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}