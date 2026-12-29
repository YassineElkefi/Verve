import type { Metadata } from "next";
import { Fredoka, Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";

import { LocaleProvider } from "@/providers/locale-provider";
import { SoundProvider } from "@/providers/sound-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Verve — Learn languages your way",
    template: "%s | Verve",
  },
  description:
    "Build real language skills through structured lessons, interactive exercises, and meaningful practice. Learn at your own pace with Verve.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fredoka.variable}`}
      data-scroll-behavior="smooth"
    >
      <body suppressHydrationWarning>
        <ThemeProvider>
          <LocaleProvider>
            <SoundProvider>{children}</SoundProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}