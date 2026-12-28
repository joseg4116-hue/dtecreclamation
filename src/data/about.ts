// ABOUT PAGE COPY — copied from trustdtec.com/about-erosion-and-sediment-control (Jose 12-14).
// Edit text here; no need to touch components. Markers (**bold**, [[text|note]]) work as in home.ts.

export const meta = {
  title: "About",
  description: "Why trust DTEC? Founded in 1995, with experienced installers, strong safety practices and a team that does what it says it will do.",
};

export const intro = {
  title: "About",
  lead: "Why should you trust DTEC with stormwater compliance challenges on your project? We pride ourselves on client trust and look forward to earning yours.",
};

export const columns = [
  {
    title: "Experience",
    items: [
      "Founded in 1995, we've solved erosion control challenges on thousands of projects.",
      "Extensive experience in Oil and Gas, Energy, Residential and Commercial sectors.",
      "Our expert installers listen for your direction, but don't need hand holding on your project.",
      "Sister company Summit Services Group: We “get” the basics of good stormwater design.",
      "Great regulator relationships and reputation across the Front Range.",
    ],
  },
  {
    title: "Services",
    items: [
      "From small partial day jobs to multi-year projects.",
      "Encompassing end-to-end erosion and sediment control solutions.",
      "Installation and Maintenance of all your control measures.",
      "D-Fence: Guaranteed maintenance-free.",
      "Drill Seeding and Hydroseeding.", // "and Blankets" left off: BUILD_SPEC says no blankets on this site
      "Concrete Washouts.",
      "Vehicle Tracking Control, Sweeping and more.",
    ],
  },
  {
    title: "Reliability",
    items: [
      "**Insured:** Our policies have been accepted by some of the most demanding clients in Colorado.",
      "**Safety Program:** We administer internal safety audits and maintain a strong safety program.",
      "**Drug and Alcohol Policy:** Our policy exceeds DOT requirements.",
      "**DOT Inspected Vehicles:** And we do not allow employees to drive their own vehicles to the site.",
      "Internal quality audit of all team leaders.",
      "**Certified:** Ask about our CISEC and other certifications.",
    ],
  },
];
export const contactCta = "Contact Us to Learn More";

export const convinced = {
  title: "Not Convinced?",
  body: "Check out the projects and resources on this site. Better yet, try us out and see if our walk matches our talk.",
  cta: { label: "View all solutions", href: "https://trustdtec.com/solutions-services/" },
};

// Photos: src/assets/team/<photo>. Leave photo null for a placeholder.
export const team = {
  title: "Executive Team",
  people: [
    {
      name: "Rick Schmitt",
      role: "General Manager",
      photo: "rick-schmitt.jpg" as string | null,
      bio: "Rick Schmitt joined DTEC in 2000 as an installer. He was soon leading a team, and now serves as General Manager overseeing all day to day operations…",
      href: "https://trustdtec.com/rick-schmitt/" as string | null,
    },
    {
      name: "Jon Kool",
      role: "Business Development Manager",
      photo: "jon-kool.jpg",
      bio: "Jon is a natural networker and problem solver. Ask about tenacity and he'll tell you what it is like to be a life long Lions fan.",
      href: "https://trustdtec.com/jon-kool/",
    },
    {
      name: "Pedro Valenzuela",
      role: "Seeding Manager",
      photo: null, // Jose will send photo + bio
      bio: "[[ |Bio coming from Jose]]",
      href: null,
    },
  ],
};

// Join Us removed (Jose 12-27).

// ON HOLD (Jose 12-27): the section stays hidden until Pedro confirms a real inspector quote.
// Add it to `quotes` and the section appears. Inspectors only; the old customer quotes are in git history.
export const testimonials = {
  title: "What the Inspectors Say",
  quotes: [] as { quote: string; name: string; from: string }[],
};
