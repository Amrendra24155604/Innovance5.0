import { OpeningDriftHero } from "@/components/OpeningDriftHero";
import { LenisProvider } from "@/components/story/LenisProvider";
import { BMWShowroomStage } from "@/components/showroom/BMWShowroomStage";
import { ShowroomChrome } from "@/components/showroom/ShowroomChrome";
import { ShowroomSections } from "@/components/showroom/ShowroomSections";

export default function Home() {
  return (
    <>
      <OpeningDriftHero />
      <LenisProvider>
        <BMWShowroomStage />
        <ShowroomChrome />
        <main id="main" className="relative z-10">
          <ShowroomSections />
        </main>
      </LenisProvider>
    </>
  );
}
