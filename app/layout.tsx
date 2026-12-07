import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Innovance 5.0 — 9 & 10 January 2027 | IoT Lab, KIIT",
  description:
    "Innovance 5.0, the flagship event of IoT Lab, KIIT. 9 & 10 January 2027 at KIIT University, Bhubaneswar. A two-day hackathon, DJ night, Game Dev event or guest speaker, and comedy close.",
  keywords: [
    "Innovance",
    "Innovance 5.0",
    "IoT Lab KIIT",
    "KIIT",
    "KIIT University",
    "sponsorship",
    "event brochure",
    "Bhubaneswar",
    "tech event",
    "hackathon",
    "DJ night",
    "game dev",
    "comedy night",
  ],
  openGraph: {
    title: "Innovance 5.0 — 9 & 10 January 2027 | IoT Lab, KIIT",
    description:
      "Two days of hackathon rounds, a DJ night, a Game Dev event or guest speaker, and comedy at KIIT University, Bhubaneswar.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Innovance 5.0 — 9 & 10 January 2027 | IoT Lab, KIIT",
    description:
      "Two days of hackathon rounds, a DJ night, a Game Dev event or guest speaker, and comedy at KIIT University, Bhubaneswar.",
  },
};

export const viewport: Viewport = {
  themeColor: "#05070d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`dark ${barlow.variable} ${spaceGrotesk.variable} ${jetbrains.variable} h-full antialiased`}
    >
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
