// Site-wide settings. Edit text here; components read from this file.

export const site = {
  yearsBadge: 30, // Joel asked for the 30-year logo — used everywhere the years appear
  name: "DTEC Reclamation",
  company: "Down to Earth Compliance, LLC",
  phone: "970.406.8934", // Pedro — main contact (Jose 12-14)
  phoneHref: "tel:+19704068934",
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
  tagline: "Reclamation",
  links: [] as { label: string; href: string }[], // Apply Now / Aplica ya removed from the header (Jose 11-27)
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
