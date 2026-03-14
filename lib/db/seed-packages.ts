import { db, pool } from "./src/index";
import { funeralPackagesTable } from "./src/schema";

const packages = [
  {
    name: "Essentials Package",
    tier: "essential",
    description: "A dignified, simple farewell with all the core elements to honor your loved one with care and respect.",
    price: "2495.00",
    includedServices: [
      "Basic casket selection",
      "Transfer of remains",
      "Preparation & embalming",
      "One-hour graveside service",
      "Death certificates (3 copies)",
      "Family coordination & planning support",
      "Online obituary listing",
    ],
    isFeatured: false,
  },
  {
    name: "Classic Package",
    tier: "standard",
    description: "Our most popular choice — a full traditional service with everything needed to celebrate a life well lived.",
    price: "4995.00",
    includedServices: [
      "Premium casket selection",
      "Transfer of remains",
      "Preparation & embalming",
      "Two-day visitation (up to 6 hrs/day)",
      "Full funeral service (chapel or church)",
      "Graveside committal service",
      "Death certificates (8 copies)",
      "Floral arrangement coordination",
      "Custom memorial tribute video slideshow",
      "Online obituary with photo gallery",
      "Complimentary grief support session",
    ],
    isFeatured: true,
  },
  {
    name: "Premier Package",
    tier: "premium",
    description: "A comprehensive, personalized celebration of life with premium selections, extended services, and white-glove support.",
    price: "8995.00",
    includedServices: [
      "Premium or custom casket selection",
      "Transfer of remains (extended range)",
      "Full preparation & embalming",
      "Three-day visitation (open hours)",
      "Full memorial or funeral service",
      "Graveside & reception coordination",
      "Death certificates (15 copies)",
      "Premium floral arrangements",
      "Custom memorial tribute video with narration",
      "Personalized keepsake memory book",
      "Online memorial page (1 year hosted)",
      "Catering coordination for reception",
      "Dedicated family liaison throughout",
      "Grief counseling sessions (3 included)",
    ],
    isFeatured: false,
  },
];

await db.insert(funeralPackagesTable).values(
  packages.map(p => ({
    name: p.name,
    tier: p.tier,
    description: p.description,
    price: p.price,
    includedServices: p.includedServices,
    isFeatured: p.isFeatured,
  }))
);

console.log("Seeded", packages.length, "funeral packages.");
await pool.end();
