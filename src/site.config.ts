import type { SiteConfig } from './facts/facts';

export type { SiteConfig };

export const siteConfig: SiteConfig = {
  factsVersion: 1,
  language: "en",
  name: "Fern & Fieldstone Landscapes",
  tagline: "Native gardens and stonework for mountain yards.",
  description: "Fern & Fieldstone Landscapes designs native plant gardens, builds stone walls and patios, and handles cleanups, hillside lawn care and drainage fixes in Asheville and nearby mountain towns.",
  url: "https://example.com",
  businessType: "home-services",
  look: "rustic",
  lookPalette: false,
  logo: { src: "", alt: "" },
  contact: {
    phone: "(828) 555-0147",
    email: "hello@example.com",
    address: {
      street: "",
      city: "Asheville",
      state: "NC",
      zip: "28801",
      country: "US",
    },
  },
  social: {
  },
  hours: [
    { id: "weekdays", days: ["mo", "tu", "we", "th", "fr"], opens: "07:30", closes: "17:00", closed: false, label: "" },
    { id: "saturday", days: ["sa"], opens: "08:00", closes: "12:00", closed: false, label: "" },
    { id: "sunday", days: ["su"], opens: "", closes: "", closed: true, label: "" },
  ],
  serviceArea: {
    places: [
      { id: "asheville", name: "Asheville", kind: "city" },
      { id: "black-mountain", name: "Black Mountain", kind: "city" },
      { id: "weaverville", name: "Weaverville", kind: "city" },
      { id: "fairview", name: "Fairview", kind: "city" },
      { id: "woodfin", name: "Woodfin", kind: "city" },
      { id: "buncombe-county", name: "Buncombe County", kind: "county" },
    ],
  },
  services: [
    { id: "native-plant-garden", name: "Native plant garden design", description: "Planting plans drawn for your sun, soil and slope, using plants native to the Southern Appalachians wherever they fit." },
    { id: "stone-walls", name: "Stone walls", description: "Dry-stacked and mortared fieldstone walls that hold back soil and give a hillside usable flat ground." },
    { id: "patios-and-paths", name: "Patios and paths", description: "Flagstone patios, stone steps and gravel paths set on a compacted base so they stay level through freeze and thaw." },
    { id: "seasonal-cleanups", name: "Seasonal cleanups", description: "Spring and fall visits to clear leaves, cut back perennials, edge beds and haul the debris away." },
    { id: "mulching-and-bed", name: "Mulching and bed care", description: "Weeding, edging and a fresh two-to-three-inch layer of shredded hardwood or leaf mulch." },
    { id: "hillside-lawn-care", name: "Hillside lawn care", description: "Mowing, trimming and overseeding on sloped yards, plus help turning unmowable banks into planted ground." },
    { id: "drainage-fixes", name: "Drainage fixes", description: "Swales, dry creek beds, French drains and downspout runs that move water away from your house and off your slope safely." },
    { id: "slope-stabilization", name: "Slope stabilization", description: "Jute netting, stone check dams and deep-rooted native plants for banks that wash out in heavy rain." },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [{ id: "links", heading: "Quick links", links: [{ label: "Privacy policy", href: "/privacy" }] }],
  footer: { contactHeading: "Contact", hoursHeading: "Hours", legal: "" },
};

export const { navigation } = siteConfig;
export default siteConfig;
