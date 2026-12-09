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
  themeColor: "#06142f",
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
