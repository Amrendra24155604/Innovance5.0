import type { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { Founder } from "@/components/site/founder";
import { Institutions } from "@/components/site/institutions";
import { KiitHero } from "@/components/site/kiit-hero";
import { SiteNav } from "@/components/site/site-nav";
import { TopTicker } from "@/components/site/top-ticker";

export const metadata: Metadata = {
  title: "KIIT & KISS — The institutions behind Innovance 5.0",
  description:
    "KIIT and KISS in Bhubaneswar: the institutions behind Innovance 5.0. 40,000+ KIIT students, 80,000 KISS learners, NAAC A++ accreditation and a model of education with social purpose.",
  keywords: [
    "KIIT",
    "KISS",
    "Kalinga Institute of Industrial Technology",
    "Kalinga Institute of Social Sciences",
    "Bhubaneswar",
    "Innovance 5.0",
    "IoT Lab KIIT",
  ],
};

export default function KiitPage() {
  return (
    <>
      <TopTicker />
      <SiteNav />
      <main id="main">
        <KiitHero />
        <Institutions />
        <Founder />
      </main>
      <Footer />
    </>
  );
}
