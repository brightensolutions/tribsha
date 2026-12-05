// All photos live in /public/images. Use photos of Indian people and Indian settings, named exactly as below
// (.jpg). Each slot's brief and a stock-photo search link are in public/images/README.md.
const p = (n: string) => `/images/${n}`; // extension is detected automatically (.jpg .jpeg .png .webp .avif)
export const img = {
  hero: p("hero"),
  farm: p("farm"),
  produce: p("produce"),
  team: p("team"),
  meeting: p("meeting"),
  strategy: p("strategy"),
  building: p("building"),
  food: p("food"),
  handshake: p("handshake"),
  exhibition: p("exhibition"),
  drinks: p("drinks"),
  audit: p("audit"),
};
