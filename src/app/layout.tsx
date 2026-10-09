import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bodyFont = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-body",
  weight: "100 900",
});

const displayFont = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-display",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Night Hawks Esports | Own the Night",
  description: "Enter the arena with Night Hawks. Discover our rosters, compete in tournaments, and follow every result from the season.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
