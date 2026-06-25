import Hero from "@/components/sections/Hero";
import Place from "@/components/sections/Place";
import Gallery from "@/components/sections/Gallery";
import Experience from "@/components/sections/Experience";
import Visit from "@/components/sections/Visit";
import CTA from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Place />
      <Gallery />
      <Experience />
      <Visit />
      <CTA />
    </>
  );
}