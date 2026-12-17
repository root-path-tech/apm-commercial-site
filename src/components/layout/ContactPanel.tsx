import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

/**
 * The copper panel the page ends on: Contact and Footer as one plate that
 * rises over the pinned section above it (see `.stage2` in globals.css). The
 * wrapper is never transformed and owns the scroll timeline; the panel inside
 * it is what moves. `#contact` is the panel itself, so the anchor and the rise
 * target are the same element.
 */
export function ContactPanel({ defaultDivision }: { defaultDivision?: string }) {
  return (
    <div data-rise-wrap className="contact-wrap relative z-10">
      <div id="contact" className="stage-contact on-copper relative bg-panel text-ink-950">
        {/* Shadow the panel casts onto the pinned section as it rises. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-16 h-16 bg-gradient-to-t from-shade to-transparent"
        />
        <Contact defaultDivision={defaultDivision} />
        <Footer />
      </div>
    </div>
  );
}
