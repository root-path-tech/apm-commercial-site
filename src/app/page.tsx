import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Achievements } from "@/components/sections/Achievements";
import { Business } from "@/components/sections/Business";
import { Gallery } from "@/components/sections/Gallery";
import { ContactPanel } from "@/components/layout/ContactPanel";
import { PinnedTail } from "@/components/layout/PinnedTail";
import { SkipLink } from "@/components/layout/SkipLink";

export default function HomePage() {
  return (
    <>
      <SkipLink />

      <Navbar />

      <main id="main-content">
        {/* Stage: the hero is sticky inside this wrapper while About slides
            over it. */}
        <div className="stage relative">
          <Hero />
          <About />
        </div>
        <Services />
        <Achievements />
        <Business />

        {/* Stage two: the Gallery is held in place (by its bottom edge) while
            the copper Contact panel, with the footer, rises over it. */}
        <div className="stage2 relative bg-verdigris-900">
          <PinnedTail>
            <Gallery />
          </PinnedTail>

          <ContactPanel />
        </div>
      </main>
    </>
  );
}
