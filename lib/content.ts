import { img, home } from "./images";
import type { Point } from "@/components/MarketJourney";
export type Step = { t: string; d: string };
export type Pillar = { slug: string; verb: string; name: string; line: string; intro: string; image: string; items: { t: string; d: string }[]; outcome: string;
  overview: string[]; approach: Step[]; fit: string[]; outcomes: string[] };

export const pillars: Pillar[] = [
  { slug: "trade-network", verb: "Connect", name: "Trade Network", line: "The power of connections.", image: img.handshake,
    intro: "Businesses scale faster when the right doors open. We build the relationships, alliances and market access that carry a business beyond its present reach.",
    items: [
      { t: "New market entry", d: "Identify, assess and open markets where your products and strengths fit." },
      { t: "Strategic alliances", d: "Introduce partners, distributors and collaborators who share your direction." },
      { t: "Exhibitions and brand presence", d: "End-to-end exhibition handling, with branding and offline marketing." },
      { t: "Online and offline marketing", d: "One brand story carried across the field, the shelf and the screen." },
      { t: "Sales that grow with you", d: "We work alongside your sales effort to turn reach into turnover and profitability." },
      { t: "Franchise network development", d: "Design and grow franchise and channel networks with consistent standards." },
      { t: "Market penetration", d: "Deepen presence in existing markets and turn reach into steady market growth." },
      { t: "Sustainable networking", d: "Relationships built to last, so every connection keeps creating value." },
    ], outcome: "Customer loyalty, healthier profitability and sustained turnover growth.",
    overview: [
      "Trade Network is where the work begins: opening doors. Many capable businesses stall not because of their product or their effort, but because they lack the right markets, partners and visibility. We close that gap with structured market access, not one-off introductions.",
      "We work beside your sales team, not around it. Market entry, alliances, exhibitions, franchise networks and marketing are planned as one effort, so each activity feeds the next and every connection is pointed at sales, profitability and turnover.",
    ],
    approach: [
      { t: "Map", d: "Understand your products, current markets, customers and sales effort, and identify where the best opportunities sit." },
      { t: "Plan", d: "Set the entry or expansion strategy, shortlist partners and channels, and agree measurable targets." },
      { t: "Open", d: "Introduce partners, run exhibitions and brand activity, and launch online and offline marketing." },
      { t: "Sustain", d: "Review results with your sales team, deepen presence in each market and keep relationships productive." },
    ],
    fit: ["Businesses entering a new region or segment", "Producers and brands looking for distributors or franchise partners", "Enterprises whose sales have plateaued in existing markets", "Companies preparing for an exhibition or trade show"],
    outcomes: ["A prioritised list of target markets and partners", "A consistent brand presence on the ground and online", "A growing channel network with shared standards", "Customer loyalty, healthier profitability and steady turnover growth"] },
  { slug: "enterprise-development", verb: "Grow", name: "Enterprise Development", line: "The power of capabilities.", image: img.strategy,
    intro: "Ambition needs capability behind it. We strengthen strategy, leadership, people and processes so the enterprise can execute at a higher level.",
    items: [
      { t: "Business strategy", d: "A clear direction translated into priorities, initiatives and measurable targets." },
      { t: "Raw material and procurement", d: "Sourcing strategy that secures quality, cost control and supply continuity." },
      { t: "Contract farming linkages", d: "Structured farm-to-enterprise partnerships that stabilise supply and quality." },
      { t: "Market research", d: "Evidence on customers, demand and competition to guide every decision." },
      { t: "Customer and industry insight", d: "A clear view of the customer in each industry, to shape offers and priorities." },
      { t: "People alignment", d: "Teams, roles and leaders aligned to the strategy and ready for the next stage." },
      { t: "Process execution", d: "Strategy turned into day-to-day execution with clear ownership and review." },
      { t: "Internal process alignment", d: "Internal processes aligned to what the market expects, so the business responds faster." },
    ], outcome: "A future-ready enterprise that turns strategy into consistent execution.",
    overview: [
      "Access without capability does not last. When a business wins new customers or markets, its strategy, sourcing, people and processes have to be ready to deliver. Enterprise Development builds that readiness.",
      "We start with evidence: market research and customer insight. From there we set the strategy, secure raw material and supply, and align people and processes, so the daily work of the business matches the direction it has chosen.",
    ],
    approach: [
      { t: "Understand", d: "Study the market, customers, competition and your current position to establish the facts." },
      { t: "Set direction", d: "Turn the findings into a strategy with clear priorities, initiatives and measurable targets." },
      { t: "Build", d: "Strengthen procurement, supply linkages, teams and processes against that strategy." },
      { t: "Execute and review", d: "Assign clear ownership, track progress on a regular cycle and adjust as the market responds." },
    ],
    fit: ["Enterprises preparing for the next stage of growth", "Processors and brands that depend on consistent raw material", "Agri-enterprises and producer groups seeking stable farm linkages", "Leadership teams that want strategy turned into execution"],
    outcomes: ["A strategy with clear priorities and targets", "Secure, cost-controlled and quality-assured supply", "Teams and processes aligned to the plan", "Decisions guided by evidence on customers and markets"] },
  { slug: "governance", verb: "Govern", name: "Governance", line: "The power of sustainability.", image: img.audit,
    intro: "Growth lasts when it is well governed. We help enterprises build accountability, transparency and professional management into how they run.",
    items: [
      { t: "Business audits", d: "Review of customer-facing, sales and operating processes, policies and structure." },
      { t: "Standard operating procedures", d: "Documented, repeatable ways of working across functions." },
      { t: "Organisation design", d: "Roles, reporting lines and structure that fit the size and stage of the business." },
      { t: "Policy frameworks", d: "Clear policies that guide responsible, consistent decision-making." },
      { t: "People governance", d: "Frameworks for accountability, performance and succession." },
      { t: "Strategic initiatives tracking", d: "Audit findings converted into initiatives, owned and followed through." },
    ], outcome: "Transparent, accountable enterprises that protect long-term value.",
    overview: [
      "Growth that is not governed tends to unravel. As a business grows, informal habits stop being enough: responsibilities blur, quality varies and decisions depend on a few people. Governance builds the structure that keeps performance steady.",
      "We begin with an audit of customer-facing, sales and operating processes, then convert the findings into owned initiatives. Alongside, we document SOPs, design the organisation and put policy and people governance in place, so accountability is clear at every level.",
    ],
    approach: [
      { t: "Audit", d: "Review processes, policies and structure to see where the business stands and where the gaps are." },
      { t: "Prioritise", d: "Convert findings into a short list of strategic initiatives, each with an owner and a timeline." },
      { t: "Document", d: "Write the SOPs, policies, role charters and reporting lines that fit your size and stage." },
      { t: "Embed", d: "Train teams, set review cycles and track initiatives until the new practices hold." },
    ],
    fit: ["Founder-led businesses moving towards professional management", "Enterprises with inconsistent quality or unclear process ownership", "Family businesses planning accountability and succession", "Companies preparing for expansion, investment or external review"],
    outcomes: ["A clear picture of gaps and priorities", "Documented, repeatable ways of working", "Defined roles, accountability and succession", "Greater transparency and protection of long-term value"] },
];

export const sectors = [
  { slug: "agriculture", name: "Agriculture", image: img.farm, d: "Growers, producer groups and agri-enterprises building stable supply, better procurement and stronger market links." },
  { slug: "food-processing", name: "Food processing", image: img.produce, d: "Processors scaling capacity, quality systems and distribution, from raw material to finished product." },
  { slug: "hospitality", name: "Hospitality", image: img.hospitality, fallback: img.exhibition, d: "Hotels, restaurants, cafes and caterers building a visible brand, loyal guests and consistent service." },
];

export const journey = ["Aspiration", "Access", "Capability", "Discipline", "Prosperity"];
export const beliefs = [
  "No business scales in isolation.", "Connection creates access.", "Capability turns access into momentum.",
  "Governance makes growth last.", "Growth is shared, or it is not growth.", "Honouring the aspiration behind every business.",
];

export const products = [
  { name: "Market Entry Programme", pillar: "Connect", image: img.handshake, d: "Market assessment, entry strategy and partner introductions for a new region or segment.", out: "Entry plan, partner shortlist, launch roadmap" },
  { name: "Exhibition and Brand Presence Package", pillar: "Connect", image: img.exhibition, d: "Complete exhibition handling with branding and offline marketing support.", out: "Stall design, brand collateral, lead capture" },
  { name: "Franchise Network Blueprint", pillar: "Connect", image: img.team, d: "Franchise model, standards and rollout plan to grow a consistent channel network.", out: "Operating model, standards manual, rollout plan" },
  { name: "Procurement and Sourcing Programme", pillar: "Grow", image: img.produce, d: "Raw material strategy that secures quality, cost control and supply continuity.", out: "Sourcing map, supplier framework, cost levers" },
  { name: "Contract Farming Framework", pillar: "Grow", image: img.farm, d: "Structured farm-to-enterprise partnerships that stabilise supply and improve quality.", out: "Partnership model, grower terms, quality protocol" },
  { name: "Market Research Studies", pillar: "Grow", image: img.strategy, d: "Evidence on customers, demand and competition to steer strategy and positioning.", out: "Insight report, opportunity sizing, recommendations" },
  { name: "Enterprise Audit Suite", pillar: "Govern", image: img.audit, d: "Audit of customer, sales and operating processes, policies and structure.", out: "Findings, gap analysis, strategic initiatives list" },
  { name: "SOP Library", pillar: "Govern", image: img.building, d: "Documented standard operating procedures across functions, ready to train and track.", out: "Function-wise SOPs, checklists, review cycle" },
  { name: "Organisation and People Governance Framework", pillar: "Govern", image: img.meeting, d: "Organisation design, roles and people governance aligned to the stage of the business.", out: "Structure, role charters, accountability framework" },
];

export type Group = { label: string; title: string; items: string[] };
export type Industry = {
  slug: string; name: string; short: string; image: string; d: string; headline: string; overview: string[];
  challenges: Step[]; programmes: Step[]; outcome: string; groups: Group[];
};
export const industries: Industry[] = [
  { slug: "agriculture", short: "Growers, producer groups and agri-enterprises", headline: "Stable supply, stronger brands and a direct line to markets.",
    overview: [
      "Agriculture rewards those who control their supply and reach their buyers directly. We work with growers, producer groups and agri-enterprises to build market links, strengthen brands and put structure behind how produce is grown, sourced and sold.",
      "Our work covers the full chain: presence at fairs and online, procurement and contract farming that steady the season, and the audits, SOPs and governance that let a producer organisation grow beyond its founders.",
    ],
    challenges: [
      { t: "Uncertain market access", d: "Produce often reaches buyers through long chains. We open direct links to dealers, processors and institutional buyers." },
      { t: "Limited brand presence", d: "Quality rarely earns recognition on its own. We build branding and visibility at agri fairs and online." },
      { t: "Variable supply and input costs", d: "Inputs and terms shift every season. Procurement strategy and contract farming terms bring stability." },
      { t: "Informal organisation", d: "Producer groups need clear roles, SOPs and governance to keep growing with trust and accountability." },
    ],
    programmes: [
      { t: "Market Entry Programme", d: "Identify buyer segments and regions for your produce, and shortlist dealers and partners to approach." },
      { t: "Exhibition and Brand Presence Package", d: "Represent your produce and producer group at agri fairs, with branding and lead capture." },
      { t: "Contract Farming Framework", d: "Set grower terms and quality protocols that stabilise supply for you and your buyers." },
      { t: "Market Research Studies", d: "Evidence on crops, demand and pricing to guide what you grow and where you sell." },
      { t: "Organisation and People Governance Framework", d: "Roles, accountability and structure that let a producer organisation scale with discipline." },
    ],
    outcome: "Producers with dependable supply, recognised brands and direct access to better markets.",
    name: "Agriculture", image: img.farm, d: "For growers, producer groups and agri-enterprises: stable supply, stronger brands and a direct line to markets.",
    groups: [
      { label: "Offline", title: "Presence on the ground", items: ["Exhibition handling at agri fairs and trade shows", "Branding for produce and producer groups", "Offline marketing to dealers and buyers", "Franchise and distribution network development"] },
      { label: "Online", title: "Presence on the screen", items: ["Online brand and producer profiles", "Digital campaigns to reach buyers", "Marketplace and direct-to-buyer listings"] },
      { label: "Supply", title: "Raw material and sourcing strategy", items: ["Input and raw material procurement strategy", "Contract farming programmes with clear terms and quality protocols"] },
      { label: "Excellence", title: "People and process", items: ["Audits of customer-related, sales and operating processes", "SOPs, policy and organisation structure", "People governance framework and alignment", "Market research on crops, demand and pricing"] },
    ] },
  { slug: "food-processing", short: "Processors scaling capacity, quality and reach", headline: "Dependable raw material, tighter processes and wider distribution.",
    overview: [
      "Processors sit between the farm and the shelf, so they carry the pressure from both ends: raw material that must arrive on time and to standard, and buyers who expect consistent quality. We help processors strengthen both ends and the operation in between.",
      "We support procurement and contract farming linkages, build the B2B presence and channel network that move product, and put the audits, SOPs and organisation design in place that keep quality and output repeatable as capacity grows.",
    ],
    challenges: [
      { t: "Raw material continuity", d: "Gaps in quality or supply stall production. Sourcing strategy and farm linkages protect continuity and cost." },
      { t: "Capacity ahead of distribution", d: "New capacity needs buyers. We build distributor, institutional and channel networks to fill it." },
      { t: "Inconsistent process and quality", d: "Output varies between shifts and sites without documented standards. SOPs and audits close the gaps." },
      { t: "Narrow buyer reach", d: "Relying on a few buyers is risky. Market entry and B2B presence widen the customer base." },
    ],
    programmes: [
      { t: "Procurement and Sourcing Programme", d: "A raw material strategy that secures quality, controls cost and keeps the plant running." },
      { t: "Contract Farming Framework", d: "Farm-to-processor partnerships with clear terms and quality protocols for consistent input." },
      { t: "Franchise Network Blueprint", d: "Standards and a rollout plan to build a consistent distributor and channel network." },
      { t: "Enterprise Audit Suite", d: "Audit of customer-related, sales and operating processes, turned into prioritised initiatives." },
      { t: "SOP Library", d: "Documented procedures for production and quality, ready to train teams and track adherence." },
    ],
    outcome: "Processors with secure supply, consistent quality and distribution that matches their capacity.",
    name: "Food processing", image: img.produce, d: "For processors scaling capacity and quality: dependable raw material, tighter processes and wider distribution.",
    groups: [
      { label: "Offline", title: "Presence on the ground", items: ["Exhibition handling at food and trade shows", "Trade branding and packaging presence", "Offline marketing to distributors and institutional buyers", "Franchise and channel network development"] },
      { label: "Online", title: "Presence on the screen", items: ["B2B digital presence and catalogues", "Online marketing to buyers and distributors", "Marketplace and e-commerce listings"] },
      { label: "Supply", title: "Raw material and sourcing strategy", items: ["Raw material procurement strategy for cost and continuity", "Contract farming linkages for consistent quality"] },
      { label: "Excellence", title: "People and process", items: ["Audits of customer-related, sales and operating processes", "SOPs for production and quality", "Organisation design and people governance", "Market research on products and segments"] },
    ] },
  { slug: "hospitality", short: "Hotels, restaurants, cafes and caterers", headline: "Full tables, loyal guests and a standard of service that never slips.",
    overview: [
      "In hospitality, a guest decides in the first few minutes and remembers for years. We help hotels, restaurants, cafes and caterers become easy to find, easy to choose and consistent to experience, whether the guest arrives through a booking platform or the front door.",
      "Our work spans brand and venue presence, multi-outlet and franchise networks, supplier and ingredient sourcing that keeps the menu steady, and the SOPs, audits and people governance that deliver the same standard at every table and every shift.",
    ],
    challenges: [
      { t: "Being found and chosen", d: "Guests compare in seconds. We build one consistent brand story across the venue, the street, social media and booking platforms." },
      { t: "Consistency across outlets and shifts", d: "Service and taste must hold as you add locations and staff. SOPs and audits keep the standard the same everywhere." },
      { t: "Supply that keeps the menu steady", d: "Ingredient and supplies sourcing that protects quality, cost and availability through the seasons." },
      { t: "Teams that grow with the business", d: "Hiring and rotas strain structure. Organisation design and people governance keep roles, ownership and standards clear." },
    ],
    programmes: [
      { t: "Brand and Venue Presence Package", d: "Brand identity, outdoor and in-venue branding, events and offline and online marketing that fill the room." },
      { t: "Multi-outlet and Franchise Blueprint", d: "Operating model, standards manual and rollout plan for consistent outlets in every location." },
      { t: "Market Entry Programme", d: "Assess new cities and guest segments, and line up partners and channels before opening." },
      { t: "Procurement and Sourcing Programme", d: "Supplier and ingredient sourcing that protects menu quality, cost and continuity." },
      { t: "Service SOP Library", d: "Front-of-house and kitchen procedures that make service and quality repeatable." },
    ],
    outcome: "Venues that guests find easily, return to often and rely on for the same standard every time.",
    name: "Hospitality", image: img.hospitality, d: "For hotels, restaurants, cafes and caterers: a visible brand, loyal guests and a team that delivers the same standard every time.",
    groups: [
      { label: "Offline", title: "Presence on the ground", items: ["Brand identity and venue branding", "Events, promotions and offline marketing", "Multi-outlet and franchise network development"] },
      { label: "Online", title: "Presence on the screen", items: ["Online brand building and social presence", "Digital marketing campaigns", "Booking and delivery platform presence"] },
      { label: "Supply", title: "Sourcing and supplier strategy", items: ["Ingredient and supplies procurement for a steady menu", "Local sourcing linkages for key produce"] },
      { label: "Excellence", title: "People and process", items: ["Audits of guest-facing, sales and operating processes", "SOPs, policy and structure", "People governance framework and alignment", "Market research on guests and trends"] },
    ] },
];

export type Detail = { t: string; d: string; chips: string[] };
export const growthDetail: Detail[] = [
  { t: "Reach", d: "We identify the markets where your products and strengths fit, set the strategy to enter them, and build networking that is sustainable: relationships that keep creating value, not one-off introductions.", chips: ["New markets", "Strategy", "Sustainable networking"] },
  { t: "Depth", d: "Once you are in a market, we deepen your presence with more customers, more outlets and more share. Market penetration today becomes market growth tomorrow.", chips: ["Market penetration", "Market growth"] },
  { t: "Return", d: "Every activity is pointed at sales, and sales at profitability and turnover. We work alongside your sales effort so reach converts into revenue you can keep.", chips: ["Sales", "Profitability and turnover"] },
  { t: "Channels", d: "We handle exhibitions end to end, with branding and offline marketing. We build franchise networks with consistent standards, and carry your brand online as well as offline.", chips: ["Exhibitions and branding", "Franchise network", "Online and offline marketing"] },
];
export const excellenceDetail: Detail[] = [
  { t: "People", d: "Teams, roles and leaders aligned to the strategy, with a people governance framework that makes accountability, performance and succession clear.", chips: ["People alignment", "People governance framework"] },
  { t: "Process", d: "Strategy becomes day-to-day execution with clear ownership. Audits of customer-related, sales and operating processes reveal the gaps, and the findings become owned strategic initiatives.", chips: ["Process execution", "Audits", "Strategic initiatives"] },
  { t: "Alignment", d: "Internal processes are aligned to what customers and the market expect, so the business responds to the market faster and more consistently.", chips: ["Internal processes", "Aligned to the market", "Market response"] },
  { t: "Foundations", d: "The structures that make performance repeatable: documented SOPs, clear policy, and an organisation design that fits the size and stage of the business.", chips: ["SOPs", "Policy", "Structure and organisation design"] },
];

// "Modus operandi" section on the home page and the About page: growth cards, then excellence cards, as one flow.
export const modusOperandi = {
  title: "Modus operandi of TRIBSHA for growth & excellence",
  sub: "Eight connected steps: we open markets and turn reach into returns, then build the people, process and foundations that make that growth last.",
};
// Business growth and Business excellence cards.
export const growthJourney = {
  title: "Business growth",
  lead: "We work beside your sales effort to open new markets, build lasting networks and turn reach into turnover.",
  points: [
    { title: "Reach", desc: "Get in front of the right markets and build relationships that last.", steps: ["New markets", "Strategy", "Sustainable networking"], image: home.growthReach, fallback: img.exhibition },
    { title: "Depth", desc: "Win more customers and a bigger share in the markets you enter.", steps: ["Market penetration", "Market growth"], image: home.growthDepth, fallback: img.strategy },
    { title: "Return", desc: "Turn that presence into sales, profit and turnover.", steps: ["Sales", "Profitability and turnover"], image: home.growthReturn, fallback: img.food },
    { title: "Channels", tag: "How we get there", desc: "The routes that carry you through all three stages.", steps: ["Exhibitions and branding", "Franchise network", "Online and offline marketing"], image: home.growthChannels, fallback: img.handshake },
  ] as Point[],
};
export const excellenceJourney = {
  title: "Business excellence",
  lead: "We strengthen the people and processes that serve your customers, so the business responds faster and performs consistently.",
  points: [
    { title: "People", desc: "Align your people to the business and give them a clear framework to lead and be held to account.", steps: ["People alignment", "People governance framework"], image: home.excellencePeople, fallback: img.team },
    { title: "Process", desc: "Make the way work gets done clear, measured and consistently executed.", steps: ["Process execution", "Audits", "Strategic initiatives"], image: home.excellenceProcess, fallback: img.meeting },
    { title: "Alignment", desc: "Bring internal processes in step with the market, so the business responds faster.", steps: ["Internal processes", "Aligned to the market", "Market response"], image: home.excellenceAlignment, fallback: img.strategy },
    { title: "Foundations", tag: "What holds it together", desc: "The structure that keeps performance repeatable.", steps: ["SOPs", "Policy", "Structure and organisation design"], image: home.excellenceFoundations, fallback: img.building },
  ] as Point[],
};

// Founder shown on the About page. The section stays hidden until a name is filled in.
// Photo: save it as /public/images/founder.webp (portrait, 4:5).
export const founder = {
  name: "Shashi Bhusan Singh",
  role: "Founder | TRIBSHA",
  credential: "Alumnus | IIM Visakhapatnam",
  statement: "Rooted in values. Connected by relationships. Driven by purpose. Committed to collective growth.",
  photo: true, // /public/images/founder.webp (4:5)
  intro: "Shashi Bhusan Singh is an entrepreneur, business growth professional and relationship-driven leader who believes that true business success is measured not merely by financial growth, but by the value it creates for people, communities and society.",
  story: [
    { title: "Rooted in agriculture", text: "Coming from a family deeply rooted in agriculture, Shashi carries a strong emotional connection with India’s farming heritage. Growing up with an understanding of farmers’ lives and the realities of cultivation shaped his belief that nutrition, quality food and good products are not privileges, but fundamental rights of every Indian. A nation known for its agricultural richness, he believes, must empower its farmers, strengthen its agricultural ecosystem and ensure that quality reaches every household." },
    { title: "Shaped by India’s diversity", text: "His father’s distinguished career in the Indian paramilitary forces, with postings across the country, exposed him to India’s extraordinary diversity of languages, cultures, traditions and communities. This upbringing gave him a deep appreciation of inclusiveness, and the understanding that, despite our differences, India is beautifully connected through its people, values and shared aspirations." },
    { title: "A heart of gold", text: "Often described as a person with a heart of gold, Shashi brings warmth, compassion and humility to his relationships. Integrity in conduct, empathy towards people, respect for every individual and an inclusive outlook are the values that guide both his personal and professional life." },
    { title: "A journey across industries", text: "His professional journey spans agriculture, textile manufacturing, consulting, sales, operations, strategic partnerships and enterprise development. Working closely with entrepreneurs, farmers, management teams and industry stakeholders has strengthened his belief that sustainable growth needs more than opportunities: it needs the right relationships, strong systems, responsible governance and committed execution. An alumnus of the Indian Institute of Management Visakhapatnam, with a Post Graduate Certification in General Management, he combines practical industry experience with formal management learning." },
  ],
  birth: "This belief gave birth to TRIBSHA, the Tribe for Business Scalability, Honouring Aspirations. Through TRIBSHA, Shashi aspires to bring businesses, entrepreneurs and industry partners together through three interconnected pillars.",
  pillars: [
    { title: "Trade Network", text: "Creating meaningful connections and facilitating opportunities for collaborative business growth." },
    { title: "Enterprise Development", text: "Enabling businesses to strengthen their people, processes, systems and growth capabilities." },
    { title: "Governance", text: "Building a culture of integrity, accountability, transparency and responsible business practices." },
  ],
  conviction: "Business should create prosperity, relationships should create trust, and growth should create value beyond oneself.",
  commitment: "Through TRIBSHA, he is committed to building an ecosystem where aspirations find direction, relationships create opportunities and enterprises grow with purpose, integrity and inclusiveness.",
};
