import { BlogPost, ProjectItem, PropertyItem } from "@/lib/types";
import { brandMedia } from "@/lib/brandContent";

export const defaultProperties: PropertyItem[] = [
  {
    title: "Premium Villa Plot - Ring Road",
    location: "Kalaburagi Ring Road",
    type: "plot",
    price: 4200000,
    areaSqft: 2400,
    description:
      "East-facing premium plot in a gated layout near schools and hospitals with clear legal documentation.",
    coverImage: brandMedia.realEstate[0],
    images: [
      brandMedia.realEstate[0],
      brandMedia.realEstate[1]
    ],
    mapUrl: "https://maps.google.com/?q=Kalaburagi+Ring+Road",
    featured: true,
    status: "available"
  },
  {
    title: "Ready 3BHK Villa - Shah Bazar",
    location: "Shah Bazar, Kalaburagi",
    type: "villa",
    price: 9800000,
    areaSqft: 3200,
    bedrooms: 3,
    bathrooms: 3,
    description:
      "Fully finished villa with modern interior package, modular kitchen, and covered parking.",
    coverImage: "https://akashinspireliving.com/wp-content/uploads/2025/11/Modern-Villa.png",
    images: [
      "https://akashinspireliving.com/wp-content/uploads/2025/11/Modern-Villa.png",
      brandMedia.gallery[4]
    ],
    mapUrl: "https://maps.google.com/?q=Shah+Bazar+Kalaburagi",
    featured: true,
    status: "available"
  },
  {
    title: "Commercial Resale Building - Super Market",
    location: "Super Market Area, Kalaburagi",
    type: "commercial",
    price: 19500000,
    areaSqft: 5400,
    description:
      "Income-generating commercial resale building with good road frontage and steady rental demand.",
    coverImage: "https://akashinspireliving.com/wp-content/uploads/2025/11/Best-Property.png",
    images: ["https://akashinspireliving.com/wp-content/uploads/2025/11/Best-Property.png"],
    mapUrl: "https://maps.google.com/?q=Super+Market+Kalaburagi",
    status: "under-development"
  }
];

export const defaultProjects: ProjectItem[] = [
  {
    title: "Lakshmi Residency - 12 Unit Apartment",
    category: "construction",
    location: "Sedam Road, Kalaburagi",
    problem:
      "Client needed a mid-budget apartment block delivered in 11 months with strict municipal compliance.",
    solution:
      "We implemented milestone-based execution, optimized vendor scheduling, and weekly site-quality audits.",
    outcome:
      "Completed in 10.5 months with 6% cost savings and all units sold before handover.",
    image: brandMedia.gallery[0]
  },
  {
    title: "Skyline 3BHK Interior - Turnkey",
    category: "interiors",
    location: "Jagat, Kalaburagi",
    problem:
      "Family wanted luxury aesthetics in a compact 3BHK while retaining functional storage and low maintenance.",
    solution:
      "Designed warm neutral palette, concealed storage walls, and factory-finished modular units.",
    outcome:
      "Delivered in 45 days; home value and rental potential significantly improved.",
    image: brandMedia.gallery[2]
  },
  {
    title: "Modern Duplex Construction",
    category: "construction",
    location: "Aland Road, Kalaburagi",
    problem:
      "Owner wanted future-proof planning with rental floor and premium front elevation on limited plot width.",
    solution:
      "Created split-use layout with structural planning for future expansion and optimized natural lighting.",
    outcome:
      "Achieved 20% better space utilization with premium street appeal and zero redesign cycles.",
    image: brandMedia.gallery[4]
  }
];

export const defaultBlogs: BlogPost[] = [
  {
    slug: "construction-cost-in-kalaburagi-2026",
    title: "Construction Cost in Kalaburagi (2026): Complete Guide",
    excerpt:
      "Understand per-sqft construction cost ranges, finishing budgets, and hidden expenses before you build.",
    coverImage: brandMedia.constructionHero,
    tags: ["Construction", "Kalaburagi", "Cost Guide"],
    content:
      "Construction cost in Kalaburagi depends on soil, structure, finishes, and labor timeline. For standard homes, expect broad ranges from economy to premium. Always split your estimate into civil work, MEP, interiors, approvals, and contingency to avoid budget surprises."
  },
  {
    slug: "2bhk-3bhk-interior-pricing-guide",
    title: "2BHK & 3BHK Interior Pricing Guide: What You Really Pay For",
    excerpt:
      "A practical breakdown of modular units, false ceiling, electrical upgrades, and finishing packages.",
    coverImage: brandMedia.interiorsHero,
    tags: ["Interiors", "Pricing", "2BHK", "3BHK"],
    content:
      "Interior budgets should be allocated by priority areas: kitchen, wardrobes, TV units, lighting, and flooring updates. A package approach helps you lock cost and delivery timelines while keeping design quality predictable."
  },
  {
    slug: "real-estate-investment-tips-kalaburagi",
    title: "Real Estate Investment Tips in Kalaburagi for First-Time Buyers",
    excerpt:
      "How to evaluate location growth, legal checks, rental yields, and resale potential in Tier-2 markets.",
    coverImage: brandMedia.realEstateHero,
    tags: ["Real Estate", "Investment", "Kalaburagi"],
    content:
      "Prioritize micro-market fundamentals: planned infrastructure, school/hospital access, and rental demand. Verify title, conversion, and approvals. Buying in growth corridors with clear documents improves long-term returns and risk control."
  }
];
