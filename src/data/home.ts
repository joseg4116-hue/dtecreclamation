// HOME PAGE COPY — from Joel's wireframe (docs/Down_To_Earth_Compliance___Website_Wireframe.pdf).
// Edit text here; no need to touch components.
//
// Two small markers work inside any text:
//   **bold text**          → bold
//   [[text|note]]          → text that still needs confirming. Shows a yellow badge in dev/preview,
//                            plain text in production. The build lists every one left.
// {years} is replaced with site.yearsBadge.

import { site } from "./site";

export const hero = {
  // Rewritten 11-27 after studying other reclamation/hydroseeding sites: say what we do and where,
  // name who it's for, then give a quote button + the phone number.
  eyebrow: "DTEC Reclamation · Seeding & revegetation across Colorado",
  title: ["Seeded, stabilized,", "and off your permit."],
  sub: "Drill seeding, skid steer seeding, hydroseeding and mulch for general contractors, developers and metro districts. We work to your schedule and your plan's spec, and hand you the paperwork the inspector needs to close out.",
  primaryCta: { label: "Get a Site Quote", href: "#quote" },
  secondaryCta: { label: `Call ${site.phone}`, href: site.phoneHref },
  proof: [
    "{years} years keeping Colorado sites compliant",
    "Rate & coverage verified",
    "Billed on measured acres",
    "Transparent, line-item pricing",
  ],
  videoAlt: "Hydroseeder spraying seed and mulch across a slope",
  // true while public/media/hero-hydroseed.* is Jose's temporary test clip (shows a CONFIRM flag)
  tempVideo: false,
};

export const pain = {
  title: "Every month your site isn't green costs you.",
  body: "Bare dirt keeps your stormwater permit open, keeps the inspector coming back, and keeps the BMP maintenance bills rolling in. Seeding done right is how you get out.",
  cards: [
    { title: "Stabilize the site", body: "Roots hold soil. Mulch holds seed until roots take over." },
    { title: "Close out the permit", body: "Established vegetation is the finish line for most stormwater permits." },
    { title: "Stop the BMP bills", body: "No more wattle repairs, silt fence resets and monthly inspections." },
  ],
};

export const guarantee = {
  eyebrow: "The Down to Earth Guarantee",
  title: ["Built to spec. Proven on paper.", "Or we make it right."],
  aside: "We can't control the weather. We control everything else — and we prove it.",
  cards: [
    { n: "01", title: "Right seed", body: "The exact mix on your plan or spec. Seed tags photographed and handed over." },
    { n: "02", title: "Right rate", body: "Pounds of seed per acre logged against the spec — no thinning the mix." },
    { n: "03", title: "Right coverage", body: "Straw or hydromulch at spec rate, photo-documented across the site." },
    { n: "04", title: "Right acres", body: "You're billed for measured acreage [[drone/GPS map|Confirm acreage method]], not a guess." },
  ],
  packet:
    "Every job ends with a **Closeout Proof Packet**: seed tags, rate log, coverage photos and an acreage map. If anything doesn't match spec, we fix it at our cost.",
  packetConfirm: "Confirm final guarantee terms (Joel sign-off)",
  packetCta: { label: "See a sample packet", href: "/guarantee#packet" },
};

export const mix = {
  title: "The mix and the timing",
  body: "Colorado native mixes blend multiple species of native grass so something is growing most of the year. The particular species chosen are all adapted to Colorado's climate and ideally are based on your site's soil type and nutrient availability.",
  cool: {
    title: "Cool-season grasses",
    body: "Grow in spring and fall, slow down in summer heat.",
    examples: "wheatgrasses, bromes, fescues",
  },
  warm: {
    title: "Warm-season grasses",
    body: "Green up late, then grow through the summer heat.",
    examples: "blue grama, buffalograss, sideoats grama, switchgrass",
  },
  colorConfirm: "Cool-season color (teal, from trustdtec.com) — not in the training app palette",
  timeline: {
    title: "Natives grow on their own schedule. We seed on yours.",
    caption: "Typical growth periods, for illustration.",
    confirm: "Confirm growth bars with seed supplier",
  },
  cards: [
    { title: "Seed goes in as soon as possible", body: "We work with your construction schedule and site access, not the calendar. When the ground is ready, we're there." },
    { title: "Native seed knows how to wait", body: "Colorado natives are adapted to sit in the soil until moisture and temperature are right, then germinate on their own." },
    { title: "Mulch holds it in place", body: "Straw or hydromulch keeps seed protected and on site while it waits for its moment." },
  ],
};

export const natives = {
  quote: "“We seed what's on the plan — or help you pick a mix if there isn't one.”",
  body: "Municipalities, MHFD and metro districts call out native mixes because they handle our dry climate, need little water once established, and hold soil long-term. We know the local specs and the plan reviewers.",
  link: { label: "Read: native mixes & agency specs →", href: "/native-mixes" },
};

export const finish = {
  eyebrow: "The Finish Line",
  title: "What “established” actually means",
  video: {
    label: "▶ VIDEO: Pedro on site — “What ‘established’ looks like (and what it doesn't)” · 60–90 sec, captioned",
    slot: "pedro-established",
  },
  lead: "Seed goes down in a day. Roots take a season or two. We stay with it until the inspector signs off.",
  body: "Your permit closes when vegetation is established — not when seed goes down. Natives are slow; a good stand can take [[1–3 growing seasons|Confirm establishment timeframe]]. Here's how we get you there:",
  steps: [
    "Seed and mulch to spec (with proof packet)",
    "Check-ins through the growing season [[ |Confirm check-in terms]]",
    "Spot reseeding where needed [[ |Confirm spot-reseeding terms]]",
    "Closeout photos and documentation for the inspector",
  ],
  target: "Typical target: [[70%|Confirm cover target]] of pre-disturbance cover — confirm against your permit.",
};

export const audience = {
  title: "Built for the people who own the dirt",
  columns: [
    { title: "General contractors", body: "Get off the site and off the permit on schedule." },
    { title: "Developers", body: "Clear line-item pricing and no surprise change orders." },
    { title: "Metro districts", body: "Native stands that meet spec and hold up long-term." },
  ],
  // Clients (Jose 12-14). Files live in src/assets/clients. `size` evens out how big each one looks.
  clients: [
    { name: "Coyote Ridge Construction", logo: "coyote-ridge.png", size: "w-[130px]" },
    { name: "Brink Constructors", logo: "brink.png", size: "w-[150px]" },
    { name: "Brinkmann Constructors", logo: "brinkmann.png", size: "w-[190px]" },
    { name: "W.E. O'Neil Construction", logo: "we-oneil.png", size: "w-[165px]" },
  ],
  certsTitle: "Trust DTEC", // same block as trustdtec.com
  certsBody:
    "We are committed to continual learning and are engaged with many industry groups to keep us at the top of our game.",
  // Same logos as trustdtec.com (Jose 11-27: copy what trustdtec.com has).
  certs: [
    { name: "IECA Member", logo: "logo-ieca.png", verified: true },
    { name: "CPESC", logo: "logo-cpesc.png", verified: true },
    { name: "CISEC", logo: "logo-CISEC.png", verified: true },
    { name: "Home Builders Association of Metro Denver", logo: "logo-hba-denver.png", verified: true },
    { name: "Associated General Contractors of America", logo: "logo-assoc-contractors.png", verified: true },
  ],
  // Real testimonial published on trustdtec.com (Jose 12-14). Never invent a quote.
  testimonial: {
    quote: "I have worked with an array of stormwater management and erosion control contractors in my career, and DTEC is easily the best.",
    name: "Ben West, CPESC, CISEC, CESSWI",
    title: "Project Environmental Coordinator",
    company: "Kiewit",
  } as null | { quote: string; name: string; title: string; company: string },
};

export const quote = {
  title: "Ready to get your site green and your permit closed?",
  body: "Send us your plan sheet or site address. You'll get a line-item quote with method, mix, mulch and measured acreage.",
  strong: "Your schedule sets the start date. We'll handle the rest.",
  jamBefore: "In a jam? Call",
  jamAfter: "— we can help.",
  form: {
    name: "Name",
    contact: "Email or phone",
    site: "Site address or project name",
    upload: "Upload plan sheet (optional)",
    uploadHint: "PDF or image, up to 25 MB.",
    uploading: "Uploading your plan sheet…",
    submit: "Get My Quote",
    success: "Thanks — we got it. We'll be in touch soon.",
    error: "Something went wrong. Please call us at",
  },
};
