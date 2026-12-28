// POP-UP COPY: "Native mixes & agency specs" (home page). Researched by Codex 12-27, checked and edited by
// Claude Code. Sources and open questions: docs/codex/native-mixes.md. Pedro still needs to review it.
// Markers (**bold**, [[text|note]]) work as in home.ts.

export const nativeMixes = {
  title: "Native mixes & agency specs",
  intro: "Before you price the job, match each area on the plan to its seed mix.",
  sections: [
    {
      title: "Why native seed?",
      body: "A Colorado native mix combines plants that grow naturally in the area. It can include grasses and wildflowers. Agencies recommend plants suited to local soil and moisture so the new cover can help protect bare ground from erosion. One site can need more than one mix, because soil moisture changes as you move uphill from a stream.",
    },
    {
      title: "What to check on your plan",
      body: "Find the species, percentages and application rates in the seed table, then check the units. Many specs use pounds of **pure live seed (PLS)** per acre, which accounts for seed purity and germination. Check the supplier's seed tag before planting.",
    },
  ],
  agencies: {
    title: "What Front Range agencies call for",
    columns: [
      { key: "agency", label: "Agency" },
      { key: "asks", label: "What they call for" },
    ],
    rows: [
      { agency: "Mile High Flood District (MHFD)", asks: "At least two mixes along streams, from the wet edge to the upper terrace. Check local seeding rules and timing." },
      { agency: "CDOT", asks: "To substitute a species: a supplier letter saying the seed isn't available, plus CDOT approval." },
      { agency: "Fort Collins", asks: "Native mixes listed and ordered in pounds of PLS per acre." },
      { agency: "Douglas County", asks: "The county publishes its own permanent, temporary and low-growth mixes, with rates in pounds of PLS per acre." },
    ] as Record<string, string>[],
    sources: [
      { label: "MHFD revegetation chapter", href: "https://www.mhfd.org/files/0399dc2a5/13_Revegetation.pdf" },
      { label: "MHFD seeding (EC-2)", href: "https://www.mhfd.org/files/97ce63ceb/38_EC-02%2BTemporary%2Band%2BPermanent%2BSeeding.pdf" },
      { label: "CDOT landscape architecture", href: "https://www.codot.gov/programs/environmental/landscape-architecture" },
      { label: "Fort Collins seed mixes", href: "https://www.fcgov.com/developmentreview/pdf/seed-mixes.pdf" },
      { label: "Douglas County seed mixes", href: "https://www.douglas.co.us/documents/seed-mix-information.pdf" },
    ],
  },
  seed: {
    title: "Where our seed comes from",
    body: "Most of our seed comes from Arkansas Valley Seed, which has a Denver branch. We also buy from [[Western Native Seed|Confirm full company name with Pedro]].",
  },
  closing: "Send us your plan and seed table, and we'll quote it.",
  cta: "Get a Site Quote",
};
