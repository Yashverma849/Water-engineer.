export type HeroSlide = {
  image: string;
  headline: string[];
  client: string;
  service: string;
  location: string;
};

export const heroSlides: HeroSlide[] = [
  {
    image: "/hero 3.png",
    headline: [
      "WE ARE LEADERS",
      "IN GROUNDWATER",
      "CONSULTING & ENGINEERING",
    ],
    client: "GSAs and other GW stakeholders throughout California.",
    service: "Groundwater Resources",
    location: "Basins and subbasins throughout California.",
  },
  {
    image: "/Hero1.png",
    headline: [
      "ENGINEERING WATER",
      "INFRASTRUCTURE",
      "FOR COMMUNITIES",
    ],
    client: "Municipal water districts and regional agencies.",
    service: "Water Supply & Distribution",
    location: "Rural and urban communities statewide.",
  },
  {
    image: "/Hero2.png",
    headline: [
      "REMOTE MONITORING",
      "& FIELD",
      "DATA SOLUTIONS",
    ],
    client: "Agencies managing groundwater in arid regions.",
    service: "Monitoring & Telemetry",
    location: "Desert basins across the Southwest.",
  },
  {
    image: "/hero4.png",
    headline: [
      "EXPERT FIELD",
      "OPERATIONS",
      "& ANALYSIS",
    ],
    client: "Public and private groundwater stakeholders.",
    service: "Well Testing & Analysis",
    location: "Basins throughout California.",
  },
  {
    image: "/hero5.png",
    headline: [
      "ENVIRONMENTAL",
      "STEWARDSHIP",
      "& WATER QUALITY",
    ],
    client: "Environmental agencies and watershed groups.",
    service: "Water Quality & Ecology",
    location: "Rivers and watersheds statewide.",
  },
  {
    image: "/hero6.jpeg",
    headline: [
      "SUSTAINABLE",
      "RESOURCE",
      "DEVELOPMENT",
    ],
    client: "Agricultural and municipal water users.",
    service: "Resource Development",
    location: "Vineyard regions and coastal valleys.",
  },
];

export const SLIDE_DURATION_MS = 7000;
