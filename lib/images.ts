// All photos live in /public/images as compressed .webp files (fastest to load), named exactly as below.
const w = (n: string) => `/images/${n}.webp`; // fixed .webp, so no failed lookups for these files
export const img = {
  hero: w("hero"),
  hero1: w("hero-1"),
  hero2: w("hero-2"),
  hero3: w("hero-3"),
  hero4: w("hero-4"),
  hero5: w("hero-5"),
  hospitality: w("hospitality"),
  reach: w("reach"),
  depth: w("depth"),
  returns: w("returns"),
  channels: w("channels"),
  people: w("people"),
  process: w("process"),
  alignment: w("alignment"),
  foundations: w("foundations"),
  farm: w("farm"),
  produce: w("produce"),
  team: w("team"),
  meeting: w("meeting"),
  strategy: w("strategy"),
  building: w("building"),
  food: w("food"),
  handshake: w("handshake"),
  exhibition: w("exhibition"),
  drinks: w("drinks"),
  audit: w("audit"),
  founder: w("founder"),
  aboutWho: w("about-who"), // About page "Who we are" photo (black and white with a plum accent, 4:5)
};

// Home page, every section after the hero: one unique photo per slot, saved in /public/images/home/
// as <name>.webp. Prompts are in public/images/home/PROMPTS.md.
// Until a file is added, each slot falls back to the photo it used before.
const h = (n: string) => `/images/home/${n}.webp`; // fixed .webp: loads straight away, no extension lookups
export const home = {
  pillarConnect: h("pillar-connect"),
  pillarGrow: h("pillar-grow"),
  pillarGovern: h("pillar-govern"),
  growthReach: h("growth-reach"),
  growthDepth: h("growth-depth"),
  growthReturn: h("growth-return"),
  growthChannels: h("growth-channels"),
  excellencePeople: h("excellence-people"),
  excellenceProcess: h("excellence-process"),
  excellenceAlignment: h("excellence-alignment"),
  excellenceFoundations: h("excellence-foundations"),
  step1: h("step-1-understand"),
  step2: h("step-2-connect"),
  step3: h("step-3-build"),
  step4: h("step-4-govern"),
  serviceExhibitions: h("service-exhibitions"),
  serviceFranchise: h("service-franchise"),
  serviceProcurement: h("service-procurement"),
  serviceContractFarming: h("service-contract-farming"),
  serviceMarketResearch: h("service-market-research"),
  serviceAudits: h("service-audits"),
  serviceSops: h("service-sops"),
  servicePeople: h("service-people"),
  industryAgriculture: h("industry-agriculture"),
  industryFoodProcessing: h("industry-food-processing"),
  industryHospitality: h("industry-hospitality"),
};

// Black-and-white plum pillar photos, used on the Services pages.
export const pillarImage: Record<string, string> = {
  "trade-network": home.pillarConnect,
  "enterprise-development": home.pillarGrow,
  governance: home.pillarGovern,
};
