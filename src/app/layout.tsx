import type { Metadata, Viewport } from "next";
import { Manrope, Marcellus, Reem_Kufi } from "next/font/google";
import localFont from "next/font/local";

import { LanguageEffect } from "@/components/ui/LanguageSwitcher";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  DEFAULT_MODE,
  DEFAULT_THEME,
  THEME_BOOTSTRAP_SCRIPT,
} from "@/lib/theme";

import "./globals.css";

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const wordmark = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const display = Reem_Kufi({
  variable: "--font-display",
  subsets: ["arabic", "latin"],
  display: "swap",
});

// Self hosted so every reader sees them, installed on their device or not.
const indopak = localFont({
  src: "./fonts/indopak-nastaleeq.woff2",
  variable: "--font-indopak",
  display: "swap",
  adjustFontFallback: false,
});

// The unicode range covers Arabic script only, which lets this face sit first
// in a stack without taking over Latin text. It is also a large file, so the
// range keeps it from downloading on pages that never show Urdu.
const nastaliq = localFont({
  src: "./fonts/jameel-noori-nastaleeq.woff2",
  variable: "--font-nastaliq",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF",
    },
    { prop: "size-adjust", value: "120%" },
  ],
});

export const metadata: Metadata = {
  title: {
    default: "Hidayah",
    template: "%s | Hidayah",
  },
  description:
    "Prayer times for your location, the Hijri calendar with its occasions, and the full Quran in Arabic, English and Urdu with tafsir and recitation.",
  applicationName: "Hidayah",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Hidayah",
    statusBarStyle: "black-translucent",
  },
  keywords: [
    "quran",
    "prayer times",
    "salah",
    "namaz",
    "hijri calendar",
    "tafsir",
    "recitation",
    "islamic app",
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#171614" },
    { media: "(prefers-color-scheme: light)", color: "#f7f4ee" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      data-mode={DEFAULT_MODE}
      className={`${body.variable} ${wordmark.variable} ${display.variable} ${indopak.variable} ${nastaliq.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
      </head>
      <body className="hd-ground flex min-h-full flex-col">
        <LanguageEffect />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
