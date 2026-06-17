export type Service = {
  id: string;
  number: string;
  title: string;
  heading: string;
  description: string;
  image: string;
};

export const services: Service[] = [
  {
    id: "service-1",
    number: "01",
    title: "Groundwater Resources",
    heading: "Groundwater Resources",
    description:
      "Groundwater resources projects are becoming increasingly complex, involving multiple stakeholders, regulatory requirements, and technical challenges. Our team provides comprehensive hydrogeologic analysis, basin management support, and sustainable yield assessments throughout California.",
    image: "/Hero1.png",
  },
  {
    id: "service-2",
    number: "02",
    title: "Wells & Pump Stations",
    heading: "Wells & Pump Stations",
    description:
      "We are experts in planning, permitting, engineering design, and construction management for production wells, monitoring wells, and pump stations. From initial feasibility through commissioning, we deliver reliable water supply infrastructure.",
    image: "/Hero2.png",
  },
  {
    id: "service-3",
    number: "03",
    title: "Treatment, Storage & Distribution",
    heading: "Treatment, Storage & Distribution",
    description:
      "Our engineers design and oversee water treatment facilities, storage reservoirs, and distribution systems that meet regulatory standards and serve growing communities. We integrate hydraulic modeling with practical, cost-effective solutions.",
    image: "/hero 3.png",
  },
  {
    id: "service-4",
    number: "04",
    title: "Environmental",
    heading: "Environmental",
    description:
      "We support environmental compliance, water quality monitoring, and ecological assessments for projects affecting groundwater, surface water, and watersheds. Our field teams combine rigorous science with regulatory expertise.",
    image: "/hero4.png",
  },
  {
    id: "service-5",
    number: "05",
    title: "Modeling",
    heading: "Modeling",
    description:
      "Our hydrogeologists develop and calibrate groundwater flow and transport models to support resource management, impact analysis, and long-term planning. We apply industry-standard tools to solve complex subsurface challenges.",
    image: "/hero5.png",
  },
  {
    id: "service-6",
    number: "06",
    title: "Data Management Systems",
    heading: "Data Management Systems",
    description:
      "Our clients are often inundated with data — field, laboratory, well and pump, hydrogeologic, groundwater level, and climate data to name a few. We work with you to design and implement integrated, client-accessible database management systems that make using your data more efficient and therefore more effective.",
    image: "/hero6.jpeg",
  },
];
