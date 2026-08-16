import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import LeadCapture from "@/components/sections/LeadCapture";
import Method from "@/components/sections/Method";
import Process from "@/components/sections/Process";
import ResultsCarousel from "@/components/sections/ResultsCarousel";
import VideoTestimonials from "@/components/sections/VideoTestimonials";
import PlansNote from "@/components/sections/PlansNote";
import LibraryPreview from "@/components/sections/LibraryPreview";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <LeadCapture />
      <Method />
      <Process />
      <ResultsCarousel />
      <VideoTestimonials />
      <PlansNote />
      <LibraryPreview />
      <FAQ />
    </>
  );
}
