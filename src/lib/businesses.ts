import {
  BUSINESS_DETAILS,
  OPERATING_DIVISIONS,
  SERVICE_CAPABILITIES,
  type OperatingDivision,
  type ServiceCapability,
} from "@/lib/constants";

export type BusinessGalleryItem = { category: string; caption: string; src: string };

export type Business = {
  slug: string;
  /** Canonical division name, e.g. "APM Wind Energy". */
  name: string;
  /** "APM": the part of the name set in copper. */
  prefix: string;
  /** "Wind Energy": the name without the prefix. */
  short: string;
  tag: string;
  /** The one-line description shown on the Our Business plate; the page's lead. */
  lead: string;
  /** PLACEHOLDER body copy for the overview section, one entry per paragraph. */
  body: readonly string[];
  /** What the division does, flattened from the Services copy. */
  capabilities: readonly string[];
  products?: readonly string[];
  hero: string;
  gallery: readonly BusinessGalleryItem[];
  /** Position in OPERATING_DIVISIONS, which is also the order of the rail. */
  index: number;
};

type Placeholder = { body: readonly string[]; hero: string; gallery: readonly string[] };

// PLACEHOLDER CONTENT, one entry per division. The body copy is generic and
// carries no figures or claims; the images are seeded Picsum photos that will
// not depict their captions (same as GALLERY_ITEMS). Replace each with the
// real thing as it arrives, and drop `unoptimized` from the images then.
const PLACEHOLDERS: Record<OperatingDivision["name"], Placeholder> = {
  "APM Wind Energy": {
    body: [
      "From site selection to commissioning and long-term operation, APM Wind Energy runs its turbines as one managed portfolio. Power is fed into the regional grid and every machine is maintained on a planned schedule, so availability stays high year after year.",
      "Every turbine is tracked and serviced as part of one maintenance programme, so faults are caught early and planned work is scheduled around wind conditions rather than after a failure.",
      "The output is delivered to the regional grid through our own transmission links, which keeps the connection between generation and supply short and under our control.",
    ],
    // The one division that already has a real photograph.
    hero: "/images/hero-wind-turbines-sunset.png",
    gallery: ["Turbine Array", "Substation and Grid Feed", "Maintenance at Height", "Wind Farm at Dusk"],
  },
  "APM Plantation": {
    body: [
      "Our estates are managed for yield and for the soil beneath them. Crop planning, agro-forestry and land stewardship follow one long-term plan, so each season builds on the last instead of drawing the land down.",
      "Planting cycles, irrigation and harvest are planned together across the estate, with agro-forestry belts that shelter the crops and keep moisture in the soil.",
      "Land is treated as a long-term asset. Soil is tested and rested on a schedule, and the estate is managed so that it stays productive for the next generation of growers.",
    ],
    hero: "https://picsum.photos/seed/apm-plantation-hero/1920/1080",
    gallery: ["Estate Overview", "Crop Rows", "Agro-Forestry Belt", "Harvest Season"],
  },
  "APM Construction": {
    body: [
      "Projects are delivered to institutional standards, from reinforced commercial structures to utility corridors. Engineering, procurement and site execution sit with one team that is accountable for the finished result.",
      "Our teams work across civil, structural and utility packages, which lets us plan sequencing and logistics for the whole site instead of handing work between separate contractors.",
      "Quality checks are built into each stage of the build, and handover documents are prepared as the work progresses so clients receive a complete record with the finished structure.",
    ],
    hero: "https://picsum.photos/seed/apm-construction-hero/1920/1080",
    gallery: ["Commercial Complex", "Reinforced Frame", "Utility Corridor", "Site Operations"],
  },
  "APM Real Estate": {
    body: [
      "We plan communities before we build them: access, utilities, green space and phasing are settled up front. Land is acquired with a long horizon, and homes are built to be lived in for decades.",
      "Each development is laid out around its roads, drainage and open space first, then divided into plots and homes, so the neighbourhood works as a whole as it fills in.",
      "Our land bank lets us phase projects over time. Buyers can see where the next stage will go, and the community grows without losing the character of its first homes.",
    ],
    hero: "https://picsum.photos/seed/apm-real-estate-hero/1920/1080",
    gallery: ["Master Plan", "Residential Block", "Landscaped Avenue", "Plot Layout"],
  },
  "APM Hotels": {
    body: [
      "APM Hotels brings stays and dining together under one standard of hospitality. Every property is run with the same attention to comfort, service and the small details that guests remember.",
      "Hotel APM Grand and Hotel APM Heritage offer rooms for business and leisure travellers, while The Delicious Restaurant and Thunders Resto Bar and Cafe serve meals for guests and visitors alike.",
      "Staff training, housekeeping and kitchen standards are set at group level, so a stay or a meal at any APM property feels familiar.",
    ],
    hero: "https://picsum.photos/seed/apm-hotels-hero/1920/1080",
    gallery: [
      "Hotel APM Grand",
      "Hotel APM Heritage",
      "The Delicious Restaurant",
      "Thunders Resto Bar and Cafe",
    ],
  },
  "APM Textiles": {
    body: [
      "Our mills take fibre through spinning to finished fabric under one roof. Automated lines and routine quality control keep yarn consistent for domestic buyers and export customers alike.",
      "Spinning, winding and fabric finishing are coordinated so that each batch can be traced from fibre to shipment, and any variation is found before it reaches a customer.",
      "Production schedules are planned around each buyer's delivery dates, with dispatch and documentation handled in-house for export orders.",
    ],
    hero: "https://picsum.photos/seed/apm-textiles-hero/1920/1080",
    gallery: ["Spinning Hall", "Yarn Winding", "Fabric Inspection", "Export Dispatch"],
  },
  "APM Steels": {
    body: [
      "APM Steels supplies structural sections, fabricated rebar and high-tensile coils to infrastructure and industrial builders. Stock is held for bulk orders and fabricated to specification.",
      "Orders can be supplied as stocked sections or fabricated to drawings, with cutting, bending and welding done in our own bays so lead times stay predictable.",
      "We work with contractors on large projects to schedule deliveries against site progress, so material arrives when it is needed and not before.",
    ],
    hero: "https://picsum.photos/seed/apm-steels-hero/1920/1080",
    gallery: ["Structural Sections", "Rebar Yard", "Fabrication Bay", "Coil Storage"],
  },
};

// A capability is a plain line, or a heading with sub-points (APM Hotels lists
// its properties that way). On the page they are all just lines.
const flatten = (capabilities: readonly ServiceCapability[]): string[] =>
  capabilities.flatMap((item) => (typeof item === "string" ? [item] : [...item.subpoints]));

export const BUSINESSES: readonly Business[] = OPERATING_DIVISIONS.map((division, index) => {
  const prefix = division.name.split(" ")[0];
  const short = division.name.slice(prefix.length + 1);
  const details = BUSINESS_DETAILS[division.name];
  const placeholder = PLACEHOLDERS[division.name];

  return {
    slug: division.slug,
    name: division.name,
    prefix,
    short,
    tag: division.tag,
    lead: details.description,
    body: placeholder.body,
    capabilities: flatten(SERVICE_CAPABILITIES[division.name]),
    products: details.products,
    hero: placeholder.hero,
    gallery: placeholder.gallery.map((caption, n) => ({
      category: short,
      caption,
      src: `https://picsum.photos/seed/apm-${division.slug}-${n + 1}/1200/900`,
    })),
    index,
  };
});

export const getBusiness = (slug: string) => BUSINESSES.find((business) => business.slug === slug);
