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
      "[[Erosion control and sediment control are our sole focus. No distractions!|Copied from trustdtec.com — odd on a seeding site. Keep, reword or remove?]]",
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

export const join = {
  title: "Join Us",
  body: "Down to Earth Compliance is committed to excellence in everything it does, and that begins with its team members. DTEC provides competitive pay rates and benefit packages. It prides itself on quality and a culture of integrity, hard work, and caring. DTEC is an equal opportunity employer and promotes a drug-free workplace.",
  // No href = the card opens an email to site.email with the job title as the subject.
  // Add a one-line body to any job when there's an approved description.
  jobs: [
    { title: "CDL Driver", body: null as string | null, href: null as string | null },
    { title: "Operator", body: null, href: null },
    { title: "Reclamation Specialist", body: null, href: null },
    { title: "Erosion Control Installer", body: "Expect hard, physically demanding work OUTSIDE, in all conditions.", href: "https://trustdtec.com/erosion-control-installer/" },
  ],
};

// Real testimonials published on trustdtec.com. Only obvious typos fixed.
export const testimonials = {
  title: "What Our Customers Say",
  quotes: [
    { quote: "I must say everyone at DTEC that I have worked with has done what they said they would do in a prompt and professional manner. The office and field personnel are courteous, respectful and communicate well to complete any and all installation needed. Completely recommend this company to anyone.", name: "Eric Eggar", from: "Murray and Stafford, LLC" },
    { quote: "DTEC was referred to me a few years ago after years of headaches from other Stormwater Management Companies. I decided to use DTEC on one of my projects and was happy the way the team communicated and got the job done correct the first time. I now use DTEC on all of my jobs, as they have become a valued partner for our company.", name: "Kurt Jones", from: "Development Manager, Starwood Land Advisors" },
    { quote: "As Bear Excavating has grown it has become harder and harder for us to install and maintain erosion control measures on jobsite after jobsite. Everyone at DTEC have always gone above and beyond to get estimates out, meet for pre-cons, install everything properly in a timely manner, and work through any issues with inspectors (at the city, county and state level). I am very grateful for the work DTEC has done for Bear Excavating in the past and look forward to working closely with them in the future.", name: "Tyler Caesar", from: "Field Manager, Bear Excavating" },
    { quote: "Weather changes fast in Colorado and that means your site can get out of compliance fast. DTEC is responsive and always comes through for us on our erosion control and maintenance needs.", name: "Richard McDonald, PCMP, LEED AP", from: "Senior Project Manager, Wood Partners" },
    { quote: "As a commercial general contractor, we've been using DTEC to handle our stormwater challenges for numerous years and have always been very satisfied with their performance. They do an excellent job providing us with multiple services and are punctual, professional and easy to work with. They're consistently willing to take the time to discuss my concerns small or large, and continually do exactly what we ask of them. I'm happy to recommend the services of DTEC!", name: "Gerard Hernandez", from: "Project Superintendent, Alcorn Construction Inc." },
    { quote: "We have called on them for emergency-related activities with as little as 12 hours' notice and they were able to provide the equipment and manpower necessary to bring us back into compliance the very next day.", name: "Scott Zimmerman", from: "Senior Project Engineer, Merrick & Company" },
    { quote: "DTEC is a key asset and partner in helping us with our risk management as it relates to stormwater issues. They are highly responsive to our needs which can, and often do, emerge at a moment's notice.", name: "Dave Robb", from: "Construction Manager, Meritage Homes" },
    { quote: "I have worked with an array of stormwater management and erosion control contractors in my career, and DTEC is easily the best.", name: "Ben West, CPESC, CISEC, CESSWI", from: "Project Environmental Coordinator, Kiewit" },
    { quote: "DTEC has done an excellent job of taking care of our project BMP needs. From sales to field execution, DTEC does what they say they will do and they work very well with our field supervisors. Response time is reliable. Pricing is fair and consistent. Installation is high quality. I highly recommend them.", name: "Jim Genco", from: "Signature Residences" },
  ],
};
