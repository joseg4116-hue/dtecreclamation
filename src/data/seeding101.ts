// SEEDING 101 COPY — from "Seeding 101 page — wireframe v1.pdf" (12-14).
// Edit text here; no need to touch components. Markers (**bold**, [[text|note]]) work as in home.ts.
// Season cards, growth chart and the three timing cards are shared with the home page (`mix` in home.ts).

export const meta = {
  title: "Seeding 101",
  description: "How DTEC Reclamation turns dirt into grass: how we select the method, seed mix, site assessment and schedule for your Colorado site.",
};

export const hero = {
  eyebrow: "Seeding 101 — the common-sense version",
  title: ["Here's how we transform dirt into grass — and how we pick the method."],
  sub: "Four decisions go into every job. Knowing them tells you what you're paying for and what to expect. We can review your engineer's plan and guide you to the best fit for your project.",
  slot: "seeding-101-hero",
  photoNote: "Full-width photo needed — seeding in progress, or a nicely established seeded area",
};

export const steps = [
  { n: "1", id: "method", title: "Select Method", body: "Factors in project size, slopes, and budget." },
  { n: "2", id: "mix", title: "Seed Mix", body: "Review proposed seed mix for cost, suitability, and availability." },
  { n: "3", id: "site", title: "Site Assessment", body: "Soil test, review site conditions, consider amendments." },
  { n: "4", id: "schedule", title: "Schedule", body: "Matching your schedule to ours, factoring in possible rain delays." },
];

export const methods = {
  title: "Step 1 · Select Method: three ways to get seed in the ground",
  cards: [
    {
      title: "Drill Seeding: Tractor",
      slot: "drill-pass",
      label: "▶ VIDEO: drill making a pass (10–15 sec loop)",
      body: "A tractor-pulled drill places seed at the right depth, in rows. Best seed-to-soil contact.",
      best: "sites from two to 200 acres. Flat ground or slopes up to 3:1, open areas.",
      link: { label: "More on drill seeding", href: "/seeding-101#drill-seeding" },
    },
    {
      title: "Drill Seeding: Skid Steer",
      slot: "skid-steer",
      label: "▶ VIDEO / PHOTO: skid steer seeding a small area",
      body: "A skid steer uses specialized attachments to duplicate the tractor seeding process, but with lighter and more maneuverable equipment.",
      best: "sites under two acres, or sites with awkward shapes or multiple small areas.",
      link: { label: "More on skid steer seeding", href: "/seeding-101#skid-steer-seeding" },
    },
    {
      title: "Hydroseeding",
      slot: "hydroseed-slope",
      label: "▶ VIDEO: hydroseeder spraying a slope",
      body: "Seed, mulch, tackifier and water, mixed in a tank and sprayed on per your spec. Fast, even coverage.",
      best: "steep slopes, pond banks, spots equipment can't reach.",
      link: { label: "More on hydroseeding", href: "/seeding-101#hydroseeding" },
    },
  ],
};

export const table = {
  title: "At a glance: which method fits your site?",
  sub: "Most sites use more than one. We'll recommend the mix in your quote.",
  columns: [
    { key: "method", label: "Method" },
    { key: "slope", label: "Slope" },
    { key: "access", label: "Equipment access" },
    { key: "cost", label: "Relative cost" },
  ],
  rows: [
    { method: "Drill: Tractor", slope: "Flat up to 3:1 slopes", access: "Large acreage, able to get one or more tractors deployed. Requires separate straw delivery, a drill, ripper, mulcher and crimper.", cost: "Lowest per-acre cost" },
    { method: "Drill: Skid Steer", slope: "Flat up to 3:1 slopes", access: "Up to two acres. All equipment on one trailer, with smaller versions of the drill, ripper, mulcher and crimper.", cost: "Higher per-acre cost" },
    { method: "Hydroseed", slope: "Steep slopes, soil stockpiles", access: "Equipment sized for the acreage, typically sprayed from a turret, with hose work to touch up hard-to-reach areas.", cost: "Highest per-acre cost" },
  ],
};

export const seedMix = {
  title: "Step 2 · Seed Mix",
  body: [
    "Selecting the right blend of grass species is partly art, and partly science. Many jurisdictions have recommended mixes that are appropriate for the local soil types and climate. Often we suggest you stick with the local blend, but it can still pay to review for seed availability, unusually expensive varieties and unrealistic custom blends an engineer may have copied from another source.",
    "Colorado native mixes blend multiple species of native grass so something is growing most of the year. The particular species chosen are all adapted to Colorado's climate and ideally are based on your site's soil type and nutrient availability.",
  ],
  video: { slot: "crimper", label: "▶ VIDEO: crimper going over straw" },
};

export const site = {
  title: "Step 3 · Site Assessment",
  body: "Like many contractors, we can provide a quote based on a set of plans, but to get the numbers dialed in and avoid surprises, we prefer to meet you onsite and customize our plan.",
  points: [
    "**Performing soil tests (highly recommended):** tells us about soil nutrients and informs seed blend considerations.",
    "**Assessing compaction, obstacles, and access:** compacted ground needs ripping before roots can get in, and access decides which equipment we bring.",
    "**Proposing soil amendments for consideration:** only when the soil test shows they'll pay off.",
  ],
  visit: "The site visit is free.",
  photo: { slot: "soil-sample", label: "PHOTO: crew member pulling a soil sample on site", alt: "Crew member pulling a soil sample on site" },
};

export const schedule = {
  title: "Step 4 · Schedule",
  body: "Many landscape architects and agronomists recommend either a spring or fall seeding window. However, we work in the construction space, where our clients are juggling many subs, budgets, and deadlines. In this scenario, our advice is to get the seeding done as soon as site conditions allow. That would be after most contractors are offsite, along with anything they have stored outdoors: materials, equipment, trailers, etc. The native mixes we use are designed by Mother Nature to lie dormant until the right moisture and temperature conditions appear.",
};

export const cta = "Select method, seed mix, site assessment, schedule — we'll put all four in your quote.";
