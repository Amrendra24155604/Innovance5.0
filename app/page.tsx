import { AboutInnovance } from "@/components/site/about-innovance";
import { Contact } from "@/components/site/contact";
import { CredibilityBand } from "@/components/site/credibility-band";
import { Footer } from "@/components/site/footer";
import { Lab } from "@/components/site/lab";
import { Legacy } from "@/components/site/legacy";
import { NextChapter } from "@/components/site/next-chapter";
import { Packages } from "@/components/site/packages";
import { Programme } from "@/components/site/programme";
import { RecentEvents } from "@/components/site/recent-events";
import { SiteNav } from "@/components/site/site-nav";
import { SponsorHero } from "@/components/site/sponsor-hero";
import { TopTicker } from "@/components/site/top-ticker";
import { WhySponsor } from "@/components/site/why-sponsor";

export default function Home() {
  return (
    <>
      <TopTicker />
      <SiteNav />
      <main id="main">
        <SponsorHero />
        <AboutInnovance />
        <CredibilityBand />
        <Lab />
        <Legacy />
        <NextChapter />
        <Programme />
        <RecentEvents />
        <WhySponsor />
        <Packages />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
