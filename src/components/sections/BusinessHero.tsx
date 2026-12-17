"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { handleSectionLinkClick } from "@/lib/hooks";
import type { Business } from "@/lib/businesses";

// Entrance stagger slot, consumed by `.hero-rise` / `.hero-line` / `.hero-draw`
// in globals.css (delay = slot * 80ms + 80ms), the same entrance as the home
// hero.
const slot = (index: number) => ({ "--i": index }) as CSSProperties;

const TICK = "h-3 w-px shrink-0 bg-current";

/**
 * The header of a business page: the home hero's photograph, scrims and
 * entrance, with the division in the headline. Not sticky and no cover scroll:
 * the page below is plain flow, so this is only the top of it.
 */
export function BusinessHero({ business }: { business: Business }) {
  const remote = business.hero.startsWith("http");

  return (
    <section className="relative isolate flex min-h-[max(92svh,640px)] flex-col overflow-hidden bg-ink-950">
      <div className="absolute inset-0 -z-20">
        <div className="hero-settle absolute inset-0">
          <Image
            src={business.hero}
            alt=""
            fill
            priority
            unoptimized={remote}
            sizes="100vw"
            className="object-cover object-[70%_50%]"
          />
        </div>
      </div>

      {/* Pulls any photograph, placeholder or real, toward the page's palette
          (same wash as the gallery slides). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-[18] bg-verdigris-900/30 mix-blend-multiply"
      />

      {/* Ink veil that lifts off the photograph on load, masking the image
          decoding in. */}
      <div
        className="hero-veil pointer-events-none absolute inset-0 -z-[15] bg-ink-950"
        aria-hidden="true"
      />

      {/* Mobile: uniform scrim for guaranteed contrast. */}
      <div
        className="absolute inset-0 -z-10 bg-ink-950/[var(--hero-scrim-mobile)] lg:hidden"
        aria-hidden="true"
      />

      {/* Desktop: left-weighted radial gradient, strongest behind the copy. */}
      <div
        className="absolute inset-0 -z-10 hidden lg:block"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 85% 120% at 16% 70%, rgb(var(--ink-950) / var(--hero-scrim-start)) 0%, rgb(var(--ink-950) / var(--hero-scrim-mid)) 45%, rgb(var(--ink-950) / var(--hero-scrim-end)) 78%)",
        }}
      />

      <div className="site-container flex flex-1 flex-col justify-between gap-16 pb-14 pt-28 lg:pb-20">
        <nav aria-label="Breadcrumb" style={slot(0)} className="hero-rise">
          <ol className="flex flex-wrap items-center gap-1 font-mono text-xs uppercase tracking-[0.18em]">
            <li>
              <Link
                href="/#divisions"
                className="inline-block py-2 text-paper-50/80 transition-colors duration-direct ease-engineered hover:text-copper-300"
              >
                Our Businesses
              </Link>
            </li>
            <li aria-hidden="true" className="text-copper-500">
              <ChevronRight size={14} strokeWidth={1.5} />
            </li>
            <li aria-current="page" className="py-2 text-paper-50">
              {business.short}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          {/* The sector as a dimension line, the same device as the Our
              Business plates: ticks at both ends, the label set into it. */}
          <div
            style={slot(1)}
            className="hero-rise flex max-w-lg items-center gap-3 text-copper-300"
          >
            <span aria-hidden="true" className={TICK} />
            <span
              aria-hidden="true"
              style={slot(3)}
              className="hero-draw h-px flex-1 origin-right bg-current opacity-70"
            />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.18em]">
              {business.tag}
            </span>
            <span
              aria-hidden="true"
              style={slot(3)}
              className="hero-draw h-px flex-1 origin-left bg-current opacity-70"
            />
            <span aria-hidden="true" className={TICK} />
          </div>

          <h1
            className="mt-6 font-display font-extrabold uppercase leading-[0.94] tracking-tight"
            style={{ fontSize: "clamp(3.25rem, 1.2rem + 8.4vw, 8rem)" }}
          >
            <span className="block overflow-hidden pb-1">
              <span style={slot(2)} className="hero-line block text-copper-500">
                {business.prefix}
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span style={slot(3)} className="hero-line block text-paper-50">
                {business.short}
              </span>
            </span>
          </h1>

          <p
            style={slot(5)}
            className="hero-rise mt-6 max-w-[52ch] font-body text-base leading-relaxed text-paper-100/90 sm:text-lg"
          >
            {business.lead}
          </p>

          <div
            style={slot(6)}
            className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Button
              href="#contact"
              onClick={(event) => handleSectionLinkClick(event, "#contact")}
              variant="primary"
              size="md"
              className="group w-full sm:w-auto"
            >
              Enquire Now
              <span aria-hidden="true" className="cta-arrow inline-block">
                →
              </span>
            </Button>
            <Button
              href="#gallery"
              onClick={(event) => handleSectionLinkClick(event, "#gallery")}
              variant="outline"
              size="md"
              className="w-full sm:w-auto"
            >
              View Gallery
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
