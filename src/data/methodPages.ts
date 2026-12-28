// COPY for /drill-seeding, /skid-steer-seeding and /hydroseeding (12-27).
// What DTEC does comes from Seeding 101 (Jose). "Good to know" facts come from the agency documents linked on
// each page; research notes are in docs/codex/method-pages.md. Pedro still needs to review all three.
// Slope, access, cost and "best for" are pulled from seeding101.ts. Markers (**bold**, [[text|note]]) work as in home.ts.

export type MethodKey = "drill" | "skidSteer" | "hydro";

export const labels = {
  glance: "At a glance",
  best: "Best for",
  slope: "Slope",
  access: "Equipment",
  cost: "Relative cost",
  how: "How the job goes",
  know: "Good to know",
  sources: "Sources:",
  ready: "Have this ready for a faster quote",
  other: "Not sure this is the one?",
  compare: { title: "Compare all three", body: "Slope, access and cost, side by side.", link: "Back to Seeding 101" },
};

const MHFD = { label: "MHFD seeding (EC-2)", href: "https://www.mhfd.org/files/97ce63ceb/38_EC-02%2BTemporary%2Band%2BPermanent%2BSeeding.pdf" };
const CDOT_DESIGN = { label: "CDOT landscape and SWMP guidance", href: "https://www.codot.gov/programs/environmental/landscape-architecture/construction-specifications-details-tools-1/207-and-212-psp-required-swmp-development-tools/landscape-plans-and-swmp-development.pdf" };
const CDOT_BUILD = { label: "CDOT seeding guidance during construction (Oct 2024)", href: "https://www.codot.gov/programs/environmental/landscape-architecture/construction-specifications-details-tools-1/207-and-212-psp-required-swmp-development-tools/207-and-212-instructions-during-construction-2.pdf" };

const plan = "Your plan sheet or site address.";
const table = "The seed table, if your plan has one. If not, we can help you pick a mix.";

export const methodPages = {
  drill: {
    index: 0, // position in the Seeding 101 cards and table
    meta: { title: "Tractor Drill Seeding", description: "Tractor drill seeding for Colorado sites from 2 to 200 acres: how it works, where it fits and what to have ready for a quote." },
    hero: {
      eyebrow: "Seeding methods · Tractor drill",
      title: ["Big, open ground?", "Drill it."],
      sub: "A tractor-pulled drill places seed in rows at the right depth, with the best seed-to-soil contact and our lowest cost per acre.",
    },
    steps: [
      { title: "Loosen the ground", body: "A ripper breaks up compacted soil so roots can get in." },
      { title: "Drill the seed", body: "The drill sets seed at the right depth, in rows." },
      { title: "Spread the straw", body: "Straw is delivered separately, then spread with a mulcher." },
      { title: "Crimp it in", body: "A crimper presses the straw into the soil so it stays put." },
    ],
    know: [
      "Drilling is CDOT's preferred seeding method, and it lists drilling for ground from flat to 3:1.",
      "Rocky soil is a problem. CDOT says not to drill it, because the drill can't get seed to the right depth.",
      "Compacted ground should be ripped or rototilled before topsoil goes down (MHFD).",
      "The seedbed should be firm, but not loose or packed hard (MHFD).",
      "Keep equipment and vehicles off the area once it's seeded (MHFD).",
    ],
    ready: [plan, table, "Acreage and the steepest slopes.", "A way in for a tractor and for straw delivery.", "Known rocky or compacted areas.", "The date other trades and stored materials will be off the area."],
    sources: [CDOT_DESIGN, CDOT_BUILD, MHFD],
    cta: "Got acres to seed? Send us the plan.",
  },
  skidSteer: {
    index: 1,
    meta: { title: "Skid Steer Drill Seeding", description: "Skid steer drill seeding for Colorado sites under two acres, odd shapes and multiple small areas: how it works and what to have ready." },
    hero: {
      eyebrow: "Seeding methods · Skid steer drill",
      title: ["Small or odd-shaped site?", "Same process, smaller machine."],
      sub: "A skid steer with specialized attachments does the same job as the tractor, with lighter equipment that's easier to maneuver.",
    },
    steps: [
      { title: "One trailer in", body: "The drill, ripper, mulcher and crimper all arrive on one trailer." },
      { title: "Loosen the ground", body: "A smaller ripper breaks up compacted soil so roots can get in." },
      { title: "Drill the seed", body: "A smaller drill sets seed in the soil, not on top of it." },
      { title: "Mulch and crimp", body: "Straw goes down, then gets crimped in so it stays put." },
    ],
    know: [
      "It costs more per acre than the tractor, so it makes sense when a tractor won't fit or the areas are small.",
      "CDOT lists drilling for ground from flat to 3:1. Steeper spots are usually hydroseeded.",
      "Rocky soil is a problem for any drill, because the seed can't get to the right depth (CDOT).",
      "Mulch needs an anchor. MHFD lists crimping and non-toxic tackifier among the options.",
      "Keep equipment and vehicles off each area once it's seeded (MHFD).",
    ],
    ready: [plan, table, "The size of each area, even if it's rough.", "Gate widths and tight spots.", "Known rocky or compacted areas.", "The date other trades and stored materials will be off each area."],
    sources: [CDOT_DESIGN, CDOT_BUILD, MHFD],
    cta: "Small areas to finish? Send us the plan.",
  },
  hydro: {
    index: 2,
    meta: { title: "Hydroseeding", description: "Hydroseeding for steep slopes, pond banks and hard-to-reach areas in Colorado: how it works, what agencies ask for and what to have ready." },
    hero: {
      eyebrow: "Seeding methods · Hydroseeding",
      title: ["Too steep to drill?", "Spray it."],
      sub: "Seed is mixed with water in a tank and sprayed on. It gives fast, even coverage on steep slopes, pond banks and spots equipment can't reach.",
    },
    steps: [
      { title: "Prep the surface", body: "The surface should be rough and firm, but not packed hard." },
      { title: "Mix the tank", body: "Seed, water and tackifier, which helps it all stick to the slope." },
      { title: "Spray the slope", body: "Most of it goes on from a turret. Hose work touches up the hard-to-reach areas." },
      { title: "Cover with mulch", body: "Hydromulch protects the seed while it waits for moisture. [[ |Pedro: do we spray seed and mulch in one pass or two?]]" },
    ],
    know: [
      "Check your spec for separate passes. CDOT treats seeding and hydromulching as separate steps, because seed sprayed with the mulch can hang up in it and sprout poorly. MHFD also asks for separate passes when practical.",
      "Where a plan calls for drilling, MHFD allows hydroseeding instead only on slopes steeper than 3:1 or where access is limited.",
      "Some jurisdictions don't allow hydroseeding or hydromulching, so check before you plan on it (MHFD).",
      "It has the highest cost per acre of the three, so many sites drill the flat ground and hydroseed only the slopes.",
      "Keep equipment and vehicles off the area once it's seeded (MHFD).",
    ],
    ready: [plan, table, "Slope steepness and length.", "How close a truck can get to the slope.", "Whether there's water on site we can use.", "Any local rules on hydroseeding in your permit or plan notes."],
    sources: [CDOT_BUILD, MHFD],
    cta: "Slopes to cover? Send us the plan.",
  },
};
