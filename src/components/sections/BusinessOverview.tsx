"use client";

import type { CSSProperties } from "react";
import { useRevealOnce } from "@/lib/hooks";
import type { Business } from "@/lib/businesses";

// Reveal choreography reuses the `.about-*` classes in globals.css; each
// element reads its stagger position from `--i`.
const slot = (index: number) => ({ "--i": index }) as CSSProperties;

const HEADING_LINES = [
  { text: "What We", accent: false },
  { text: "Deliver", accent: true },
] as const;

/**
 * The business in words. The heading stays in view on the left while a wide
 * reading column runs down the right: the first paragraph is set as a lead and
 * the rest as body text, so the column takes as many paragraphs as the copy
 * needs without the layout changing. Below lg it is one column.
 */
export function BusinessOverview({ business }: { business: Business }) {
  const [headRef, headRevealed] = useRevealOnce<HTMLDivElement>();
  const [textRef, textRevealed] = useRevealOnce<HTMLDivElement>();

  const [lead, ...rest] = business.body;

  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="relative bg-verdigris-900 pb-24 pt-20 lg:pb-36 lg:pt-28"
    >
      <div className="site-container grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div
          ref={headRef}
          data-revealed={headRevealed}
          className="lg:sticky lg:top-28 lg:col-span-4"
        >
          <h2
            id="overview-heading"
            className="font-display font-extrabold uppercase leading-[0.98] tracking-tight"
            style={{ fontSize: "clamp(2.25rem, 1.2rem + 3.8vw, 4.25rem)" }}
          >
            {HEADING_LINES.map((line, index) => (
              <span key={line.text} className="block overflow-hidden pb-1">
                <span
                  style={slot(index)}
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

          {business.products && (
            <ul style={slot(2)} className="about-item biz-chips mt-8">
              {business.products.map((product) => (
                <li key={product}>{product}</li>
              ))}
            </ul>
          )}
        </div>

        {/* PLACEHOLDER copy (see lib/businesses.ts). */}
        <div ref={textRef} data-revealed={textRevealed} className="lg:col-span-8">
          {/* The copper segment is the same mark that opens the dimension line
              in the header; the hairline runs on from it. */}
          <span
            aria-hidden="true"
            style={slot(0)}
            className="about-draw relative block h-px w-full bg-verdigris-700"
          >
            <span className="absolute left-0 top-0 h-px w-16 bg-copper-300" />
          </span>

          <div className="max-w-[68ch]">
            <p
              style={slot(1)}
              className="about-item mt-10 font-body text-xl leading-relaxed text-paper-50 sm:text-2xl sm:leading-relaxed"
            >
              {lead}
            </p>

            {rest.map((paragraph, index) => (
              <p
                key={paragraph}
                style={slot(index + 2)}
                className="about-item mt-7 font-body text-lg leading-[1.75] text-paper-100/90"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
