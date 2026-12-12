import { img, home } from "./images";

// Images for the three industry pages, saved in /public/images/industries/ as <file>.webp.
// Until a file is added, each slot shows the photo named in `fallback`.
// Prompts for every file are in public/images/home/PROMPTS.md (section 8).
const f = (n: string) => `/images/industries/${n}.webp`;

export type Media = { src: string; fallback: string };
export type GalleryItem = Media & { label: string };
export type Feature = Media & { title: string; d: string };
export type IndustryMedia = {
  banner: Media[]; /** first three photos form the collage beside "How we partner" */ gallery: GalleryItem[]; galleryTitle: string; gallerySub: string;
  /** Optional full-width capability slider; when set, it replaces the scrolling image strip. */
  features?: { title: string; sub: string; slides: Feature[] };
};

export const industryMedia: Record<string, IndustryMedia> = {
  agriculture: {
    banner: [
      { src: f("agriculture-banner-1"), fallback: home.industryAgriculture },
      { src: f("agriculture-banner-2"), fallback: img.farm },
      { src: f("agriculture-banner-3"), fallback: img.produce },
      { src: f("agriculture-banner-4"), fallback: img.hero5 },
    ],
    features: {
      title: "What we do on the ground",
      sub: "From the farm to the lab to the buyer, we stay close to every step.",
      slides: [
        { title: "Robust farmer collaboration", src: f("agriculture-farmers"), fallback: home.industryAgriculture,
          d: "We work hand in hand with farmers and producer groups through structured contract farming, clear grower terms and on-field guidance, so supply is steady and quality is built in at the source." },
        { title: "Laboratory and testing", src: f("agriculture-lab"), fallback: home.industryFoodProcessing,
          d: "Produce is tested for quality, purity and safety before it moves on. Lab checks and quality protocols give buyers confidence and help growers earn better prices." },
        { title: "Procurement and sourcing", src: f("agriculture-procurement"), fallback: img.produce,
          d: "A clear raw material strategy that secures the right quality at the right cost, with dependable sourcing that keeps supply flowing through every season." },
        { title: "Market linkages", src: f("agriculture-markets"), fallback: img.exhibition,
          d: "We open direct links to dealers, processors and institutional buyers, and build brand presence at agri fairs and online, so produce reaches better markets." },
      ],
    },
    galleryTitle: "From the field",
    gallerySub: "The produce our agriculture partners grow, source and sell.",
    gallery: [
      { label: "Grains and cereals", src: f("agriculture-grains"), fallback: img.food },
      { label: "Pulses", src: f("agriculture-pulses"), fallback: img.food },
      { label: "Fresh vegetables", src: f("agriculture-vegetables"), fallback: img.produce },
    ],
  },
  "food-processing": {
    banner: [
      { src: f("food-processing-banner-1"), fallback: home.industryFoodProcessing },
      { src: f("food-processing-banner-2"), fallback: img.produce },
      { src: f("food-processing-banner-3"), fallback: img.food },
      { src: f("food-processing-banner-4"), fallback: home.excellenceProcess },
    ],
    features: {
      title: "What we do on the ground",
      sub: "",
      slides: [
        { title: "Raw material and farm linkages", src: f("food-processing-sourcing"), fallback: img.produce,
          d: "Gaps in quality or supply stall production. A raw material strategy and contract farming linkages secure consistent input, protect continuity and keep costs under control." },
        { title: "Process and quality systems", src: f("food-processing-quality"), fallback: home.industryFoodProcessing,
          d: "Output should not vary between shifts and sites. Audits and documented SOPs for production and quality close the gaps and keep output repeatable as capacity grows." },
        { title: "Distribution and channel networks", src: f("food-processing-distribution"), fallback: home.growthReach,
          d: "New capacity needs buyers. We build distributor, institutional and channel networks, with clear standards and a rollout plan, so distribution keeps pace with the plant." },
        { title: "Market entry and B2B presence", src: f("food-processing-markets"), fallback: img.exhibition,
          d: "Relying on a few buyers is risky. Exhibitions at food and trade shows, B2B catalogues and online marketing widen the customer base and open new segments." },
      ],
    },
    galleryTitle: "On the line",
    gallerySub: "The products our food processing partners make and move.",
    gallery: [
      { label: "Spices and masalas", src: f("food-processing-spices"), fallback: img.food },
      { label: "Flours and grains", src: f("food-processing-flours"), fallback: img.food },
      { label: "Edible oils", src: f("food-processing-oils"), fallback: img.drinks },
    ],
  },
  hospitality: {
    banner: [
      { src: f("hospitality-banner-1"), fallback: home.industryHospitality },
      { src: f("hospitality-banner-2"), fallback: img.food },
      { src: f("hospitality-banner-3"), fallback: img.drinks },
      { src: f("hospitality-banner-4"), fallback: home.excellenceAlignment },
    ],
    features: {
      title: "What we do on the ground",
      sub: "",
      slides: [
        { title: "Being found and chosen", src: f("hospitality-brand"), fallback: home.industryHospitality,
          d: "Guests compare in seconds. We build one consistent brand story across the venue, the street, social media and booking platforms, with events and marketing that fill the room." },
        { title: "Consistency across outlets and shifts", src: f("hospitality-consistency"), fallback: home.excellenceAlignment,
          d: "Service and taste must hold as you add locations and staff. Front-of-house and kitchen SOPs and regular audits keep the standard the same at every table and every shift." },
        { title: "Supply that keeps the menu steady", src: f("hospitality-supply"), fallback: img.food,
          d: "Ingredient and supplies sourcing, with local linkages for key produce, that protects menu quality, cost and availability through the seasons." },
        { title: "Multi-outlet and franchise growth", src: f("hospitality-outlets"), fallback: home.growthChannels,
          d: "An operating model, standards manual and rollout plan for consistent outlets in every city, backed by organisation design and people governance as the team grows." },
      ],
    },
    galleryTitle: "At the table",
    gallerySub: "The places our hospitality partners run.",
    gallery: [
      { label: "Hotels and resorts", src: f("hospitality-hotels"), fallback: home.industryHospitality },
      { label: "Fine dining", src: f("hospitality-fine-dining"), fallback: img.food },
      { label: "Cafés", src: f("hospitality-cafes"), fallback: img.drinks },
    ],
  },
};
