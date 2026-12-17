"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_PATTERNS, businessHref } from "@/lib/constants";
import { useRevealOnce } from "@/lib/hooks";
import { BUSINESSES, type Business } from "@/lib/businesses";

// Reveal choreography reuses the `.about-*` classes in globals.css; each
// element reads its stagger position from `--i`.
const slot = (index: number) => ({ "--i": index }) as CSSProperties;

const HEADING_LINES = [
  { text: "More From", accent: false },
  { text: "APM Groups", accent: true },
] as const;

/**
 * The other six divisions, as tiles that carry the same textures as the rail
 * on the home page. They run on from the current business (the one after it
 * first, wrapping round), so the first tile is always "next".
 */
export function MoreBusinesses({ current }: { current: Business }) {
  const [headerRef, headerRevealed] = useRevealOnce<HTMLDivElement>();
  const [gridRef, gridRevealed] = useRevealOnce<HTMLUListElement>();

  const others = BUSINESSES.map((_, offset) => BUSINESSES[(current.index + 1 + offset) % BUSINESSES.length]).filter(
    (business) => business.slug !== current.slug,
  );

  return (
    <section
      id="more-businesses"
      aria-labelledby="more-businesses-heading"
      className="relative bg-verdigris-900 pb-24 lg:pb-36"
    >
      <div className="site-container">
        <div ref={headerRef} data-revealed={headerRevealed}>
          {/* Same seam as the home page's sections. */}
          <span
            aria-hidden="true"
            style={slot(0)}
            className="about-draw block h-px w-full bg-verdigris-700"
          />

          <h2
            id="more-businesses-heading"
            className="mt-14 font-display font-extrabold uppercase leading-[0.98] tracking-tight lg:mt-20"
            style={{ fontSize: "clamp(2.25rem, 1.2rem + 3.8vw, 4.25rem)" }}
          >
            {HEADING_LINES.map((line, index) => (
              <span key={line.text} className="block overflow-hidden pb-1">
                <span
                  style={slot(index + 1)}
                  className={
                    line.accent
                      ? "about-line block text-copper-300"
                      : "about-line block text-paper-50"
                  }
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h2>
        </div>

        <ul
          ref={gridRef}
          data-revealed={gridRevealed}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-5"
        >
          {others.map((business, position) => (
            <li key={business.slug} style={slot(position)} className="about-item">
              <Link
                href={businessHref(business.slug)}
                className="biz-tile biz-ink group relative flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-tick border border-verdigris-700 bg-verdigris-950 p-6 transition-[border-color,transform] duration-150 ease-engineered hover:border-copper-300 focus-visible:border-copper-300 active:scale-[0.98] lg:min-h-[15rem]"
              >
                <div
                  aria-hidden="true"
                  className={`biz-texture ${BUSINESS_PATTERNS[business.index]}`}
                />

                <span className="relative flex items-start justify-end">
                  <ArrowUpRight
                    size={22}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-verdigris-300 transition-[color,transform] duration-200 ease-engineered group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper-300"
                  />
                </span>

                <span className="relative">
                  <span className="block font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-paper-50 lg:text-[2.25rem]">
                    <span className="text-copper-300">{business.prefix}</span> {business.short}
                  </span>
                  <span className="mt-3 block font-mono text-xs font-medium uppercase tracking-[0.18em] text-paper-100/80">
                    {business.tag}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
