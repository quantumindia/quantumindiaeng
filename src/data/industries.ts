import { withPublicBasePath } from "@/lib/public-path";

export type Industry = {
  slug: string;
  name: string;
  description: string;
  image: string;
  applications: string[];
  solutions: string[];
  overview: string;
  challenges: string[];
  solutionAreas: { title: string; description: string }[];
};

export const industries: Industry[] = [
  {
    slug: "textile",
    name: "Textile",
    description:
      "Steam and flow-control support for process heating, finishing and utility services.",
    image: withPublicBasePath("/images/industries/textile.jpg"),
    applications: ["Process heating", "Dyeing and finishing", "Utility distribution"],
    solutions: ["Steam traps", "Control valves", "Pressure reducing valves"],
    overview:
      "Textile production relies on stable steam temperatures for dyeing, finishing, drying and utility distribution. Consistent condensate removal and accurate flow control help protect fabric quality, equipment availability and process energy use.",
    challenges: [
      "Pressure variation across dyeing and finishing stages",
      "Condensate logging in long or changing steam loads",
      "Moisture control in drying and finishing operations",
      "Frequent start-up, shutdown and batch changes",
    ],
    solutionAreas: [
      { title: "Steam distribution", description: "Support for headers, branches and pressure-reduction duties." },
      { title: "Condensate management", description: "Steam traps and drainage arrangements suited to varying batch loads." },
      { title: "Process control", description: "Control valves selected for temperature and process regulation." },
    ],
  },
  {
    slug: "power-energy",
    name: "Power & energy",
    description:
      "Valve and steam-system support for generation, distribution and utility services.",
    image: withPublicBasePath("/images/industries/power_energy.jpg"),
    applications: ["Boiler houses", "Steam headers", "Cooling water"],
    solutions: ["Steam traps", "Safety valves", "Control valves"],
    overview:
      "Power and energy plants depend on dependable isolation, control and pressure protection across boiler houses, steam headers, turbine auxiliaries and utility systems.",
    challenges: [
      "High pressure and high-temperature operating duties",
      "Reliable protection of critical boiler and turbine systems",
      "Stable control of steam pressure and flow",
      "Condensate recovery and equipment uptime",
    ],
    solutionAreas: [
      { title: "Boiler house systems", description: "Pressure reduction, isolation and condensate-handling equipment." },
      { title: "Steam headers", description: "Flow control and pressure protection for distribution networks." },
      { title: "Utility reliability", description: "Product selection coordinated with ratings and operating conditions." },
    ],
  },
  {
    slug: "pharmaceutical",
    name: "Pharmaceutical",
    description:
      "Process and utility components selected for controlled production and cleaning systems.",
    image: withPublicBasePath("/images/industries/pharmaceutical.jpg"),
    applications: ["Process utilities", "Clean steam", "CIP/SIP systems"],
    solutions: ["Control valves", "Steam traps", "Instrumentation"],
    overview:
      "Pharmaceutical processes require controlled steam and utility conditions for clean processing, sterilization, CIP/SIP systems and supporting production equipment.",
    challenges: [
      "Clean, stable utility and process temperatures",
      "Repeatable control for sterilization and cleaning cycles",
      "Condensate removal without process interruption",
      "Clear documentation and application traceability",
    ],
    solutionAreas: [
      { title: "Clean steam duties", description: "Control and isolation arrangements for steam utility systems." },
      { title: "CIP/SIP systems", description: "Valve selection for clean-in-place and sterilization applications." },
      { title: "Process utilities", description: "Steam traps and pressure-control products for supporting plant systems." },
    ],
  },
  {
    slug: "food-beverage",
    name: "Food & beverage",
    description:
      "Flow-control products for production utilities, heating and process services.",
    image: withPublicBasePath("/images/industries/food_beverage.webp"),
    applications: ["Dairy", "Breweries", "Edible oils"],
    solutions: ["Steam traps", "Control valves", "Isolation valves"],
    overview:
      "Food and beverage plants use steam for cooking, pasteurization, cleaning, drying and utility services. Reliable condensate discharge and hygienic process control support consistent production.",
    challenges: [
      "Accurate temperature control across heating processes",
      "Rapid, reliable condensate removal",
      "Frequent cleaning and process changeovers",
      "Stable utility pressure and process availability",
    ],
    solutionAreas: [
      { title: "Process heating", description: "Valves for cooking, pasteurization and thermal treatment duties." },
      { title: "Steam distribution", description: "Pressure reduction and condensate management for plant utilities." },
      { title: "Cleaning systems", description: "Equipment selection for CIP and utility isolation requirements." },
    ],
  },
  {
    slug: "packaging",
    name: "Packaging",
    description:
      "Steam and flow-control support for production utilities and packaging operations.",
    image: withPublicBasePath("/images/industries/packaging.jpg"),
    applications: ["Process utilities", "Heating services", "Compressed-air systems"],
    solutions: ["Control valves", "Steam traps", "Pressure reducing valves"],
    overview:
      "Packaging operations depend on stable heat, compressed-air and process-utility systems. Correct valve and condensate arrangements help maintain machine uptime and consistent line performance.",
    challenges: [
      "Fast equipment cycling and intermittent steam demand",
      "Reliable drainage for short operating batches",
      "Stable pressure in production and heating utilities",
      "Safe, accessible maintenance during line shutdowns",
    ],
    solutionAreas: [
      { title: "Production utilities", description: "Control and isolation equipment for process-support systems." },
      { title: "Heating applications", description: "Steam traps and pressure-control valves for thermal services." },
      { title: "Compressed-air systems", description: "Flow-control components coordinated with equipment requirements." },
    ],
  },
  {
    slug: "rubber-tyre",
    name: "Rubber & tyre",
    description:
      "Steam and flow-control support for mixing, curing and production utility systems.",
    image: withPublicBasePath("/images/industries/rubber_tyre.jpg"),
    applications: ["Mixing operations", "Curing processes", "Production utilities"],
    solutions: ["Steam traps", "Control valves", "Pressure reducing valves"],
    overview:
      "Rubber and tyre manufacturing uses steam for curing, heating, mixing and production utilities. Stable pressure and condensate removal support repeatable cycle quality and plant reliability.",
    challenges: [
      "Heavy or variable steam demand during curing cycles",
      "Temperature consistency across moulds and process equipment",
      "Condensate removal in hot, intermittent production duties",
      "Protection of pumps, valves and utility distribution equipment",
    ],
    solutionAreas: [
      { title: "Curing systems", description: "Control and pressure regulation for press and curing services." },
      { title: "Condensate recovery", description: "Trap and drainage arrangements for batch and continuous loads." },
      { title: "Production utilities", description: "Valve products for steam headers and process-support lines." },
    ],
  },
];

export function getIndustryBySlug(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
