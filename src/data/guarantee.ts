// OUR GUARANTEE COPY — from "Our Guarantee page — draft v1.pdf" (12-14).
// Edit text here; no need to touch components. Markers (**bold**, [[text|note]]) work as in home.ts.

export const meta = {
  title: "Our Guarantee",
  description: "Right seed, right rate, right coverage, right acres. What the Down to Earth Guarantee covers, what it doesn't, and the proof you get.",
};

export const hero = {
  eyebrow: "The Down to Earth Guarantee",
  title: ["Built to spec. Proven on paper.", "Or we make it right."],
  sub: "We can't control the weather. We control everything else — and we prove it.",
};

export const plan = {
  title: "Plan, then promise",
  design: {
    title: "1 · We design the plan with you",
    before: "Our four ",
    link: { label: "Seeding 101", href: "/seeding-101" },
    after: " steps (select method, seed mix, site assessment, schedule) work out the best plan for your site and budget. It ends in a written agreement.",
  },
  build: {
    title: "2 · We build it by the book",
    body: "Once the plan is agreed, our guarantee is simple: we build exactly what's in it. No swapped seed, no thinned rates, no skimped mulch, no shortcuts that put your closeout at risk.",
  },
  line: "The planning is where we're flexible. The building is where we're not.",
};

export const promises = {
  title: "Once the plan is signed, we promise four things",
  sub: "Each promise comes with proof you can hand to an owner, an inspector or your accounting team.",
  cards: [
    { n: "01", title: "Right seed", body: "The exact mix on your plan or spec.", proof: "seed tags photographed and handed over." },
    { n: "02", title: "Right rate", body: "Pounds of seed per acre that match the spec. No thinning the mix.", proof: "rate log of seed used against acres seeded." },
    { n: "03", title: "Right coverage", body: "Straw or hydromulch at the spec rate, across the whole site.", proof: "coverage photos taken across the site." },
    { n: "04", title: "Right acres", body: "You're billed for measured acreage, not a guess.", proof: "[[acreage map|Drone or GPS?]]." },
  ],
};

export const packet = {
  title: "The Closeout Proof Packet",
  body: "Every job ends with one packet that documents what went in the ground.",
  items: ["Seed tags", "Seeding rate log", "Mulch coverage photos", "Measured acreage map"],
  photo: { slot: "proof-packet", label: "IMAGE: sample Closeout Proof Packet (cover page + photo spread)", alt: "Sample Closeout Proof Packet" },
  // Set href (e.g. "/media/sample-packet.pdf") when a real sample exists; the button appears then.
  sample: { label: "See a sample packet", href: null as string | null, note: "Sample packet file needed for the “See a sample packet” button" },
};

export const terms = [
  {
    title: "What you need to know about our guarantee",
    body: "Rain and wind can deteriorate straw coverage or wash out seed after we've left the site, even on a perfectly executed job. Our guarantee covers the conditions and the executed plan when we finish seeding your project. If there are any deficiencies in keeping our seeding promise, let us know within 48 hours of our demobilization, and we'll come back and make it right. Or better yet, watch our implementation, meet our team, and ask any questions you have while we are on site.",
  },
  {
    title: "What we don't guarantee — and why",
    body: "Native grass growth depends on adequate rain and moderate temperatures, which are out of our control. Natives grow on their own schedule, and a good stand can take [[1–3 growing seasons|Confirm establishment timeframe]]. What we do promise is that everything going into the ground is right, so the seed is ready when conditions are.",
  },
];

export const whyNot = {
  title: "Why not guarantee grass establishment for permit closeout?",
  points: [
    "If a contractor offers a growth guarantee, they have to build worst-case scenarios into their proposal. We can do that, too, but most clients would rather know what a professional installation costs than pay up front to cover every eventuality.",
    "Getting regulators to agree with you on what counts as a healthy level of growth is too subjective. The good news is that to get out of your permit, you don't need a perfect meadow. In most cases, the standard is 70% or better coverage compared to the vegetative coverage that existed before construction. Given that more attainable goal, how much do you want to pay for a growth guarantee?",
    "What time frame is reasonable for a growth guarantee, if one is provided? A newly seeded area can take multiple years to establish, so who gets to decide when to trigger a callback?",
  ],
  close: "We think our guarantee is the logical alternative to a costly and contentious growth guarantee.",
};

export const pricing = {
  title: "Transparent, line-item pricing",
  columns: [
    { title: "Every item listed", body: "Method, seed mix, mulch and acreage each show on your quote." },
    { title: "Measured acres", body: "The invoice matches the acreage map, not an estimate." },
    { title: "No surprise change orders", body: "It is not uncommon for larger projects to need touch-up after the first growing season. Our proposal lays out the cost of any return trips, whether to address weather-related washouts, vehicle traffic, or other changed site conditions." },
  ],
};

export const cta = "Your schedule sets the start date. We'll handle the rest.";
