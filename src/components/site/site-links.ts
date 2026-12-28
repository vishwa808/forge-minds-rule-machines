export const SITE_URL = "https://www.asquareinnovations.in";

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export const BRAND = {
  name: "A² Innovations",
  legalName: "A Square Innovations",
  alternateNames: ["A² Innovations", "asquareinnovations", "A Square Innovations Oddanchatram"],
  tagline: "Forge the Mind. Rule the Machine.",
  udyam: "UDYAM-TN-18-0100597",
  founder: {
    name: "Vishwa M",
    role: "Founder & Director",
  },
  baseRegion: {
    locality: "Oddanchatram",
    district: "Dindigul District",
    state: "Tamil Nadu",
    country: "India",
    countryCode: "IN",
    display: "Based in Oddanchatram, Tamil Nadu, India · Operating virtually",
    operatingModel: "Remote & on-site engagements across Tamil Nadu",
  },
  serviceRegions: [
    "Oddanchatram",
    "Dindigul",
    "Madurai",
    "Coimbatore",
    "Trichy",
    "Erode",
    "Salem",
    "Chennai",
    "Tirunelveli",
    "Kanyakumari",
  ],
} as const;

export const CONTACT = {
  phoneDisplay: "+91 63830 83336",
  phoneHref: "tel:+916383083336",
  phoneE164: "+916383083336",
  emailGeneral: "asquareinnovationsinfo@gmail.com",
  emailHr: "hr@asquareinnovations.in",
} as const;

export function getWhatsAppHref(
  message = "Hello A Square Innovations, I'd like to discuss a project.",
): string {
  return `https://wa.me/916383083336?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "AI Advisor", to: "/advisor" },
  { label: "Projects", to: "/projects" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Use", to: "/terms" },
] as const;
