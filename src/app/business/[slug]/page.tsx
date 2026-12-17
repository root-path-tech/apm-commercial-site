import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { SkipLink } from "@/components/layout/SkipLink";
import { PinnedTail } from "@/components/layout/PinnedTail";
import { ContactPanel } from "@/components/layout/ContactPanel";
import { BusinessHero } from "@/components/sections/BusinessHero";
import { BusinessOverview } from "@/components/sections/BusinessOverview";
import { MoreBusinesses } from "@/components/sections/MoreBusinesses";
import { Gallery } from "@/components/sections/Gallery";
import { SITE_NAME, businessHref } from "@/lib/constants";
import { BUSINESSES, getBusiness } from "@/lib/businesses";

// Static export: every business is rendered at build time and anything else is
// a 404, so Apache serves /business/<slug>/index.html with no rewrite rules.
export const dynamicParams = false;

export function generateStaticParams() {
  return BUSINESSES.map((business) => ({ slug: business.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const business = getBusiness((await params).slug);
  if (!business) return {};

  const path = businessHref(business.slug);
  const logo = "/images/apm-logo.png";
  return {
    title: business.name,
    description: business.lead,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title: business.name,
      description: business.lead,
      images: [{ url: logo, width: 1181, height: 1181, alt: "APM Group of Companies" }],
    },
    twitter: { card: "summary", title: business.name, description: business.lead, images: [logo] },
  };
}

export default async function BusinessPage({ params }: Props) {
  const business = getBusiness((await params).slug);
  if (!business) notFound();

  return (
    <>
      <SkipLink />

      <Navbar />

      <main id="main-content">
        <BusinessHero business={business} />
        <BusinessOverview business={business} />
        <Gallery
          items={business.gallery}
          heading={[
            { text: business.short, accent: false },
            { text: "Gallery", accent: true },
          ]}
          description={`A look at ${business.name} sites, assets and operations.`}
          label={`${business.name} gallery`}
        />

        {/* Same ending as the home page: the last section is held in place
            while the copper Contact panel, with the footer, rises over it. */}
        <div className="stage2 relative bg-verdigris-900">
          <PinnedTail>
            <MoreBusinesses current={business} />
          </PinnedTail>

          <ContactPanel defaultDivision={business.name} />
        </div>
      </main>
    </>
  );
}
