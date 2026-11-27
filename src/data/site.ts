// Site-wide settings. Edit text here; components read from this file.

export const site = {
  yearsBadge: 30, // Joel asked for the 30-year logo — used everywhere the years appear
  name: "DTEC Reclamation",
  company: "Down to Earth Compliance, LLC",
  phone: "303.306.1606",
  phoneHref: "tel:+13033061606",
  email: "info@trustdtec.com",
  address: "15690 E. 33rd Avenue, Aurora, CO 80011",
  parentUrl: "https://trustdtec.com",
  linkedinUrl: "https://www.linkedin.com/company/down-to-earth-compliance-llc/",
  careersUrl: "https://trustdtec.com/aplica/",
  description:
    "DTEC Reclamation seeds, mulches and hydroseeds Colorado construction sites to spec — with a closeout proof packet you can hand to the inspector.",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Seeding 101", href: "/seeding-101" },
  { label: "Our Guarantee", href: "/guarantee" },
  { label: "Permit Closeout", href: "/permit-closeout" },
  { label: "About", href: "/about" },
];

// Brand row on the right of the header (trustdtec.com: "DOWN TO EARTH COMPLIANCE" + teal links)
export const header = {
  tagline: "DTEC Reclamation · Down to Earth Compliance",
  links: [
    { label: "Erosion Control & BMPs", href: "https://trustdtec.com" },
    { label: "Aplica ya", href: "https://trustdtec.com/aplica/" },
  ],
};

export const footer = {
  quickLinks: [
    { label: "Seeding 101", href: "/seeding-101", lang: undefined },
    { label: "Our Guarantee", href: "/guarantee", lang: undefined },
    { label: "Native Mixes", href: "/native-mixes", lang: undefined },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/down-to-earth-compliance-llc/", lang: undefined },
    { label: "Aplica ya", href: "https://trustdtec.com/aplica/", lang: "es" },
  ],
  crossLink: {
    text: "Need erosion control or BMP services?",
    linkText: "Visit trustdtec.com →",
  },
};
