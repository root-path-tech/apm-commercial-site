"use client";

import { useCallback, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTACT_LINK, NAV_LINKS } from "@/lib/constants";
import {
  handleSectionLinkClick,
  resolveSectionHref,
  useBlockScroll,
  useFinishHashRise,
  useFocusTrap,
  useScrollSpy,
} from "@/lib/hooks";
import { engineeredEase, springIndicator } from "@/lib/animations";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

// Contact has no text link: it is the CTA button. It is still watched, so the
// Gallery does not stay marked as current while the Contact panel covers it.
// `#more-businesses` is a business page's last section; it counts as Our
// Business (see activeHref), so Gallery does not stay current beneath it.
const NAV_HREFS: readonly string[] = [
  ...NAV_LINKS.map((link) => link.href),
  "#more-businesses",
  CONTACT_LINK.href,
];

const SCROLL_THRESHOLD = 80;

// Mobile menu motion. Everything here is opacity + transform with a duration
// and an ease, so framer hands it to the compositor (WAAPI) and it keeps
// running even while React and the page's scroll effects are busy. Springs run
// on the main thread, which is where the open stutter came from. Leaving is
// quicker than arriving: the user has already decided.
const menuOverlay = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.22, ease: engineeredEase } },
  exit: { opacity: 0, transition: { duration: 0.16, ease: engineeredEase } },
} as const;

const menuLinks = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.04 } },
} as const;

const menuLink = {
  hidden: { opacity: 0, transform: "translateY(12px)" },
  visible: {
    opacity: 1,
    transform: "translateY(0px)",
    transition: { duration: 0.28, ease: engineeredEase },
  },
} as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // The link the underline is currently following: pointer hover or keyboard
  // focus. null means "rest on the active page link".
  const [pointed, setPointed] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // useMotionValueEvent only triggers our setState when the threshold is
  // actually crossed, not on every scroll frame — avoids the "React state
  // tied to raw scroll" perf trap while still being a plain boolean.
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > SCROLL_THRESHOLD;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useBlockScroll(menuRef, menuOpen);
  useFocusTrap(menuRef, menuOpen, closeMenu);

  useFinishHashRise(pathname);

  // Section links are hashes that live on the home page; from a business page
  // they point back to it (see resolveSectionHref). Everything below works in
  // resolved hrefs, so the active link and the underline agree on both pages.
  const resolve = (href: string) => resolveSectionHref(pathname, href);
  const navLinks = NAV_LINKS.map((link) => ({ ...link, href: resolve(link.href) }));
  const contactHref = resolve(CONTACT_LINK.href);
  const mobileLinks = [...navLinks, { ...CONTACT_LINK, href: contactHref }];

  // The section on screen (About, Services, ...); above the first section it
  // is the hero, so Home. A business page is a part of Our Business until its
  // own Gallery or Contact is on screen.
  const sectionHref = useScrollSpy(NAV_HREFS);
  const activeHref = sectionHref
    ? sectionHref === "#more-businesses"
      ? "/#divisions"
      : resolve(sectionHref)
    : pathname === "/"
      ? "/"
      : pathname.startsWith("/business")
        ? "/#divisions"
        : null;
  const underlineHref = pointed ?? activeHref;

  // Mouse only: touch fires synthetic enter events on tap and would leave
  // the underline parked on whatever was last pressed.
  const onLinkEnter = (href: string) => (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "mouse") setPointed(href);
  };

  return (
    // `reducedMotion="user"` drops transform/layout animation (the sliding
    // underline, icon rotation, link stagger) and keeps opacity, which is
    // exactly the "gentler, not zero" behaviour DESIGN.md asks for.
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center md:h-[76px]">
        {/* Surface layer. The blur and border live on their own layer and
            fade in with opacity, instead of transitioning backdrop-filter
            itself (which re-rasterises the blur every frame). */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 border-b border-ink-700/50 bg-ink-900/[0.92] backdrop-blur-[12px] transition-opacity duration-[180ms] ease-engineered",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />

        <div className="nav-container relative flex items-center justify-between gap-4">
          {/* The lockup carries the name, so there is no separate wordmark:
              the image's alt text is the link's accessible name. */}
          <Link
            href="/"
            className="flex shrink-0 items-center transition-transform duration-direct ease-engineered active:scale-[0.97]"
          >
            <Logo sizes="56px" priority className="h-12 w-12 md:h-14 md:w-14" />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
            onPointerLeave={() => setPointed(null)}
          >
            {navLinks.map((link) => {
              const isActive = link.href === activeHref;
              const isPointed = link.href === pointed;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? (link.href === "/" ? "page" : "location") : undefined}
                  onClick={(event) => handleSectionLinkClick(event, link.href)}
                  onPointerEnter={onLinkEnter(link.href)}
                  onFocus={() => setPointed(link.href)}
                  onBlur={() => setPointed(null)}
                  className={cn(
                    "relative whitespace-nowrap py-2 font-display text-[13px] font-bold text-paper-50/80 transition-colors duration-direct ease-engineered xl:text-sm",
                    (isActive || isPointed) && "text-paper-50",
                  )}
                >
                  {link.label}
                  {underlineHref === link.href && (
                    // One shared underline that glides between links
                    // (layoutId) rather than each link drawing its own, so
                    // moving across the nav reads as a single object.
                    <motion.span
                      layoutId="nav-underline"
                      aria-hidden="true"
                      transition={springIndicator}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-copper-500"
                    />
                  )}
                </Link>
              );
            })}
            {/* Pointing at the CTA releases the underline back to the
                active page; it only follows the text links. */}
            <span className="shrink-0" onPointerEnter={() => setPointed(null)}>
              <Button
                href={contactHref}
                onClick={(event) => handleSectionLinkClick(event, contactHref)}
                variant="outline"
                size="sm"
              >
                {CONTACT_LINK.label}
              </Button>
            </span>
            {/* The switch's own hit area is padded, so pull it in to keep
                the visible gap to the CTA the same as between the links. */}
            <ThemeToggle className="-mr-1" />
          </nav>

          <div className="flex items-center lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className="relative flex h-11 w-11 items-center justify-center text-paper-50"
            >
              {/* No icon swap: the open menu is a full-screen layer with its
                  own close button, so this one is never seen as an X. */}
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            variants={menuOverlay}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-[60] flex touch-none flex-col overscroll-contain bg-ink-950 lg:hidden"
          >
            <div className="site-container flex h-16 items-center justify-between">
              <ThemeToggle />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="ml-auto flex h-11 w-11 items-center justify-center text-paper-50"
              >
                <X size={24} aria-hidden="true" />
              </button>
            </div>

            <motion.nav
              aria-label="Mobile primary"
              initial="hidden"
              animate="visible"
              variants={menuLinks}
              className="site-container flex flex-1 flex-col justify-center gap-6 pb-16"
            >
              {mobileLinks.map((link) => (
                <motion.div key={link.href} variants={menuLink}>
                  <Link
                    href={link.href}
                    onClick={(event) => {
                      handleSectionLinkClick(event, link.href);
                      closeMenu();
                    }}
                    className="font-display text-[28px] font-extrabold uppercase tracking-tight text-paper-50 transition-colors duration-direct ease-engineered hover:text-copper-300"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
