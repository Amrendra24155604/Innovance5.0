import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const barlow = localFont({
  src: [
    { path: "./fonts/barlow-condensed-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/barlow-condensed-latin-600-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/barlow-condensed-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/barlow-condensed-latin-700-italic.woff2", weight: "700", style: "italic" },
    { path: "./fonts/barlow-condensed-latin-800-normal.woff2", weight: "800", style: "normal" },
    { path: "./fonts/barlow-condensed-latin-800-italic.woff2", weight: "800", style: "italic" },
    { path: "./fonts/barlow-condensed-latin-900-normal.woff2", weight: "900", style: "normal" },
    { path: "./fonts/barlow-condensed-latin-900-italic.woff2", weight: "900", style: "italic" },
  ],
  variable: "--font-barlow",
  display: "swap",
});

const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/montserrat-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

const jetbrains = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Innovance 5.0 — 9 & 10 January 2027 | IoT Lab, KIIT",
  description:
    "Innovance 5.0, the flagship event of IoT Lab, KIIT. 9 & 10 January 2027 at KIIT University, Bhubaneswar. Two days of hackathon, game dev, EDM night and a social close.",
  keywords: [
    "Innovance",
    "Innovance 5.0",
    "IoT Lab KIIT",
    "KIIT",
    "KIIT University",
    "event brochure",
    "Bhubaneswar",
    "tech event",
    "hackathon",
    "game dev",
    "EDM night",
    "social night",
  ],
  openGraph: {
    title: "Innovance 5.0 — 9 & 10 January 2027 | IoT Lab, KIIT",
    description:
      "Two days of building, shipping and showing up: hackathon, game dev, EDM night and a social close at KIIT University, Bhubaneswar.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Innovance 5.0 — 9 & 10 January 2027 | IoT Lab, KIIT",
    description:
      "Two days of building, shipping and showing up: hackathon, game dev, EDM night and a social close at KIIT University, Bhubaneswar.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070C38",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`dark ${barlow.variable} ${montserrat.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="preload"
          href="/models/scene.glb"
          as="fetch"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-carbon text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-wec-red focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
