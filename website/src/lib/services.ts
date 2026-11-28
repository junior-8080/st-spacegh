import {
  AirVent,
  BatteryCharging,
  BrickWall,
  BrushCleaning,
  Bug,
  Cctv,
  ConciergeBell,
  Cog,
  Droplets,
  FireExtinguisher,
  HandHeart,
  Headset,
  ShieldCheck,
  Shovel,
  Trash2,
  Trees,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * ST-SPACE's offering is organised as Categories -> Services:
 * Soft Facility Management and Hard Facility Management, each with its own list of services.
 * The category descriptions and service names are the client's wording.
 */
export type ServiceCategory = {
  slug: CategorySlug;
  title: string;
  icon: LucideIcon;
  /** The client's one-line definition of the category. */
  short: string;
  /** Banner line on the category page. */
  intro: string;
  long: string[];
  imageLabel: string;
  /** Photo in /public/images; omitted categories show the branded placeholder. */
  image?: string;
  imagePosition?: string;
  metaDescription: string;
};

export type CategorySlug = "soft-facility-management" | "hard-facility-management";

export type ServiceItem = {
  /** Used as the anchor id on the category page, e.g. /services/soft-facility-management#security-management */
  slug: string;
  name: string;
  category: CategorySlug;
  icon: LucideIcon;
  description: string;
};

export const categories: ServiceCategory[] = [
  {
    slug: "soft-facility-management",
    title: "Soft Facility Management",
    icon: HandHeart,
    short: "The services, people and activities that make a facility comfortable, hygienic, secure and welcoming.",
    intro: "Keeping your facility clean, secure, hygienic and welcoming for everyone who uses it, every day.",
    long: [
      "Soft Facility Management focuses on the services, people and activities that make a facility comfortable, hygienic, secure and welcoming. It is the part of facility management your staff, tenants and visitors notice every day.",
      "Every site has an agreed scope, schedule and point of contact, so you always know what is being done and when. Whether you manage a corporate office, a school, a hospital or a residential estate, we tailor each service to the way your facility is used.",
    ],
    imageLabel: "ST-SPACE cleaning crew pressure-washing a marble courtyard",
    image: "/images/courtyard-cleaning-crew.jpeg",
    imagePosition: "object-[50%_30%]",
    metaDescription:
      "Soft Facility Management in Accra and Kumasi: cleaning and janitorial services, security, waste management, landscaping, pest control and fumigation, reception and hygiene management.",
  },
  {
    slug: "hard-facility-management",
    title: "Hard Facility Management",
    icon: Cog,
    short: "The physical infrastructure, building systems, equipment and technical installations that keep a facility operational.",
    intro: "Keeping your building systems, equipment and infrastructure safe, reliable and running.",
    long: [
      "Hard Facility Management covers the physical infrastructure, building systems, equipment and technical installations that keep a facility operational. When these systems fail, work stops, so we look after them before they break down.",
      "We combine planned preventive maintenance with fast corrective repairs, keep clear maintenance records and give you one accountable partner for every system in your building.",
    ],
    imageLabel: "ST-SPACE technical team on an industrial facility site",
    image: "/images/industrial-facility-team.jpeg",
    imagePosition: "object-[60%_50%]",
    metaDescription:
      "Hard Facility Management in Accra and Kumasi: electrical, plumbing, HVAC, fire detection and protection, generator and power backup, building fabric maintenance, CCTV and access control.",
  },
];

const SOFT: CategorySlug = "soft-facility-management";
const HARD: CategorySlug = "hard-facility-management";

export const services: ServiceItem[] = [
  // Soft Facility Management
  {
    slug: "cleaning-and-janitorial-services",
    name: "Cleaning and janitorial services",
    category: SOFT,
    icon: BrushCleaning,
    description: "Scheduled daily, periodic and deep cleaning that keeps offices, washrooms and common areas spotless.",
  },
  {
    slug: "security-management",
    name: "Security management",
    category: SOFT,
    icon: ShieldCheck,
    description: "Trained security personnel, patrols and visitor control to protect your people and property.",
  },
  {
    slug: "waste-management-and-sanitation",
    name: "Waste management and sanitation",
    category: SOFT,
    icon: Trash2,
    description: "Collection, segregation and safe disposal of waste, with sanitation that meets health standards.",
  },
  {
    slug: "landscaping-and-gardening",
    name: "Landscaping and gardening",
    category: SOFT,
    icon: Trees,
    description: "Lawn care, planting, pruning and garden upkeep that keep your grounds green and attractive.",
  },
  {
    slug: "pest-control-and-fumigation",
    name: "Pest control and fumigation",
    category: SOFT,
    icon: Bug,
    description: "Safe, approved treatments against termites, rodents, mosquitoes and insects, plus disinfection.",
  },
  {
    slug: "reception-and-front-desk-services",
    name: "Reception and front desk services",
    category: SOFT,
    icon: ConciergeBell,
    description: "Professional, welcoming front desk staff to greet visitors and manage enquiries.",
  },
  {
    slug: "customer-service-and-client-relations",
    name: "Customer service and client relations",
    category: SOFT,
    icon: Headset,
    description: "A responsive point of contact for occupants and clients, with requests tracked to completion.",
  },
  {
    slug: "groundskeeping",
    name: "Groundskeeping",
    category: SOFT,
    icon: Shovel,
    description: "Upkeep of compounds, walkways, car parks and outdoor areas so your site always looks its best.",
  },
  {
    slug: "hygiene-and-environmental-management",
    name: "Hygiene and environmental management",
    category: SOFT,
    icon: Droplets,
    description: "Washroom hygiene, consumables and environmental practices that keep your facility healthy.",
  },
  // Hard Facility Management
  {
    slug: "electrical-installations-and-maintenance",
    name: "Electrical installations and maintenance",
    category: HARD,
    icon: Zap,
    description: "Installation, inspection and repair of wiring, lighting, distribution boards and fittings.",
  },
  {
    slug: "plumbing-and-water-supply-systems",
    name: "Plumbing and water supply systems",
    category: HARD,
    icon: Wrench,
    description: "Pipes, pumps, tanks and fittings maintained for a reliable, leak-free water supply.",
  },
  {
    slug: "air-conditioning-and-ventilation",
    name: "Air conditioning and ventilation (HVAC)",
    category: HARD,
    icon: AirVent,
    description: "Servicing, repair and installation of air-conditioning and ventilation for comfortable spaces.",
  },
  {
    slug: "fire-detection-and-protection-systems",
    name: "Fire detection and protection systems",
    category: HARD,
    icon: FireExtinguisher,
    description: "Fire alarms, detectors, extinguishers and suppression systems kept tested and compliant.",
  },
  {
    slug: "generator-and-power-backup-maintenance",
    name: "Generator and power backup maintenance",
    category: HARD,
    icon: BatteryCharging,
    description: "Servicing of generators, UPS and inverters so you keep running through power outages.",
  },
  {
    slug: "building-fabric-maintenance",
    name: "Building fabric maintenance (roofs, walls, floors and ceilings)",
    category: HARD,
    icon: BrickWall,
    description: "Repairs and upkeep of roofs, walls, floors and ceilings to protect the structure of your building.",
  },
  {
    slug: "cctv-and-access-control-systems",
    name: "CCTV and access control systems",
    category: HARD,
    icon: Cctv,
    description: "Installation and maintenance of CCTV cameras, card access and entry systems.",
  },
];

export function getCategory(slug: string): ServiceCategory | undefined {
  return categories.find((category) => category.slug === slug);
}

export function servicesIn(category: CategorySlug): ServiceItem[] {
  return services.filter((service) => service.category === category);
}

/** Options for the contact form's "service of interest" select. */
export const SERVICE_OPTIONS = [...categories.map((category) => category.title), "Other"];
