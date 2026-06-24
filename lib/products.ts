export type Product = {
  sku: string;
  slug: string;
  name: string;
  category: Category;
  subcategory: string;
  price: number;
  rentable: boolean;
  dailyRental: number | null;
  sizes: string[];
  colors: string[];
  onHand: number;
  weight: number;
  description: string;
};

export type Category =
  | "Snorkel & Dive"
  | "Surfing"
  | "Beach Essentials"
  | "Fishing"
  | "Apparel";

export const CATEGORIES: { label: Category; slug: string; icon: string; tagline: string }[] = [
  { label: "Snorkel & Dive", slug: "snorkel-dive", icon: "🤿", tagline: "Explore Apo Island's world-class reef" },
  { label: "Surfing",        slug: "surfing",       icon: "🏄", tagline: "Ride the waves around the Visayas" },
  { label: "Beach Essentials", slug: "beach-essentials", icon: "🏖️", tagline: "Everything you need for a perfect beach day" },
  { label: "Fishing",        slug: "fishing",       icon: "🎣", tagline: "Cast a line in the Visayan Sea" },
  { label: "Apparel",        slug: "apparel",       icon: "👕", tagline: "Gear up in Rusti Shack style" },
];

function parseSizes(raw: string): string[] {
  if (!raw || raw === "—") return [];
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}

function parseColors(raw: string): string[] {
  if (!raw || raw === "—") return [];
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}

function toSlug(sku: string): string {
  return sku.toLowerCase();
}

const RAW_PRODUCTS = [
  // ── Snorkel & Dive ──────────────────────────────────────────────────────────
  { sku: "FIN-001", name: "Open-Heel Dive Fins", category: "Snorkel & Dive", subcategory: "Fins", price: 79.00, rentable: true, dailyRental: 6.44, sizes: "S (W6-7), L (M9-10), XL (M11-12), M (W8-9 / M7-8)", colors: "Black", onHand: 18, weight: 1.2 },
  { sku: "FIN-002", name: "Travel Snorkel Fins", category: "Snorkel & Dive", subcategory: "Fins", price: 49.99, rentable: true, dailyRental: 5.38, sizes: "S (W6-7), L (M9-10), XL (M11-12), M (W8-9 / M7-8)", colors: "Black", onHand: 20, weight: 0.95 },
  { sku: "FIN-003", name: "Kids Swim Fins", category: "Snorkel & Dive", subcategory: "Fins", price: 29.99, rentable: true, dailyRental: 3.15, sizes: "Kids M, Kids S", colors: "Aqua", onHand: 20, weight: 0.55 },
  { sku: "SNK-001", name: "Reef Explorer Snorkel Mask", category: "Snorkel & Dive", subcategory: "Masks", price: 42.99, rentable: true, dailyRental: 4.78, sizes: "L, M, S", colors: "Black, Clear", onHand: 30, weight: 0.4 },
  { sku: "SNK-002", name: "Pro Anti-Fog Snorkel Mask", category: "Snorkel & Dive", subcategory: "Masks", price: 58.00, rentable: true, dailyRental: 5.51, sizes: "L, M, S", colors: "Black, Clear", onHand: 13, weight: 0.45 },
  { sku: "SNK-003", name: "Junior Snorkel Set (Kids)", category: "Snorkel & Dive", subcategory: "Sets", price: 34.99, rentable: true, dailyRental: 4.35, sizes: "Age 4-7, Age 8-12", colors: "Aqua, Pink", onHand: 22, weight: 0.55 },
  { sku: "SNK-004", name: "Adult Snorkel Set", category: "Snorkel & Dive", subcategory: "Sets", price: 64.99, rentable: true, dailyRental: 7.01, sizes: "L, M, S", colors: "Black", onHand: 25, weight: 0.85 },
  { sku: "SNK-005", name: "Dry-Top Snorkel", category: "Snorkel & Dive", subcategory: "Snorkels", price: 28.50, rentable: true, dailyRental: 3.02, sizes: "", colors: "", onHand: 22, weight: 0.2 },
  { sku: "WET-001", name: "3mm Shorty Wetsuit", category: "Snorkel & Dive", subcategory: "Wetsuits", price: 109.00, rentable: true, dailyRental: 10.31, sizes: "L, M, S, XL", colors: "Black", onHand: 48, weight: 1.1 },

  // ── Surfing ─────────────────────────────────────────────────────────────────
  { sku: "KIT-001", name: "Beginner Kitesurf Kit", category: "Surfing", subcategory: "Kitesurf", price: 1099.00, rentable: false, dailyRental: null, sizes: "7 m2, 9 m2, 12 m2", colors: "Blue, Red, Yellow", onHand: 8, weight: 11 },
  { sku: "KIT-002", name: "Kitesurf Harness", category: "Surfing", subcategory: "Kitesurf", price: 139.00, rentable: false, dailyRental: null, sizes: "L, M, S, XL", colors: "Black", onHand: 22, weight: 1.4 },
  { sku: "SUR-001", name: "7'2 Funboard Surfboard", category: "Surfing", subcategory: "Surfboards", price: 449.00, rentable: true, dailyRental: 25.42, sizes: "", colors: "", onHand: 22, weight: 5.5 },
  { sku: "SUR-002", name: "9'0 Longboard Surfboard", category: "Surfing", subcategory: "Surfboards", price: 599.00, rentable: true, dailyRental: 29.91, sizes: "", colors: "", onHand: 34, weight: 7.2 },
  { sku: "SUR-003", name: "Beginner Foam Surfboard", category: "Surfing", subcategory: "Surfboards", price: 279.00, rentable: true, dailyRental: 15.03, sizes: "7'0, 8'0, 9'0", colors: "Blue", onHand: 15, weight: 4.8 },
  { sku: "SUR-004", name: "Surf Leash 8ft", category: "Surfing", subcategory: "Accessories", price: 22.50, rentable: false, dailyRental: null, sizes: "6 ft, 7 ft, 8 ft, 9 ft", colors: "Black", onHand: 16, weight: 0.2 },
  { sku: "SUR-005", name: "Surf Wax Tropical", category: "Surfing", subcategory: "Accessories", price: 5.99, rentable: false, dailyRental: null, sizes: "", colors: "", onHand: 80, weight: 0.1 },
  { sku: "SUR-006", name: "Skim Board Pro", category: "Surfing", subcategory: "Skimboards", price: 89.00, rentable: true, dailyRental: 11.62, sizes: "Adult, Youth", colors: "Tropical", onHand: 35, weight: 1.8 },

  // ── Beach Essentials ────────────────────────────────────────────────────────
  { sku: "BCH-001", name: "Sand Shovel & Bucket Set", category: "Beach Essentials", subcategory: "Kids", price: 14.99, rentable: true, dailyRental: 2.05, sizes: "", colors: "", onHand: 95, weight: 0.3 },
  { sku: "BCH-002", name: "Beach Ball Inflatable", category: "Beach Essentials", subcategory: "Kids", price: 6.99, rentable: true, dailyRental: 1.70, sizes: "", colors: "", onHand: 75, weight: 0.1 },
  { sku: "BCH-003", name: "Beach Towel Tropical Print", category: "Beach Essentials", subcategory: "Towels", price: 24.99, rentable: true, dailyRental: 2.71, sizes: "Standard", colors: "Palm Print, Reef Print, Sunset Print", onHand: 20, weight: 0.5 },
  { sku: "BCH-004", name: "Microfiber Quick-Dry Towel", category: "Beach Essentials", subcategory: "Towels", price: 28.00, rentable: true, dailyRental: 3.29, sizes: "L (80x160cm), M (60x120cm)", colors: "Black, Blue, Coral", onHand: 39, weight: 0.3 },
  { sku: "BCH-005", name: "Beach Umbrella 7ft", category: "Beach Essentials", subcategory: "Shade", price: 54.00, rentable: true, dailyRental: 7.74, sizes: "", colors: "", onHand: 8, weight: 1.8 },
  { sku: "BCH-006", name: "Pop-Up Beach Tent", category: "Beach Essentials", subcategory: "Shade", price: 89.00, rentable: true, dailyRental: 10.40, sizes: "", colors: "", onHand: 6, weight: 2.5 },
  { sku: "BCH-007", name: "Reef-Safe Sunscreen SPF50", category: "Beach Essentials", subcategory: "Sun Care", price: 19.99, rentable: false, dailyRental: null, sizes: "", colors: "", onHand: 5, weight: 0.2 },
  { sku: "BCH-008", name: "After-Sun Aloe Gel", category: "Beach Essentials", subcategory: "Sun Care", price: 13.99, rentable: false, dailyRental: null, sizes: "", colors: "", onHand: 70, weight: 0.25 },
  { sku: "BCH-009", name: "Polarized Sunglasses", category: "Beach Essentials", subcategory: "Eyewear", price: 39.99, rentable: false, dailyRental: null, sizes: "One Size", colors: "Aviator/Black, Aviator/Gold, Cat-Eye/Tortoise, Sport/Black, Wayfarer/Black, Wayfarer/Tortoise", onHand: 22, weight: 0.1 },
  { sku: "BCH-010", name: "Waterproof Phone Pouch", category: "Beach Essentials", subcategory: "Accessories", price: 12.99, rentable: false, dailyRental: null, sizes: "", colors: "", onHand: 65, weight: 0.05 },
  { sku: "BCH-011", name: "Reef Walker Water Shoes", category: "Beach Essentials", subcategory: "Footwear", price: 38.00, rentable: true, dailyRental: 3.07, sizes: "W6-7, W8-9, M9-10, M11-12, Kids 2-4", colors: "Aqua, Black", onHand: 32, weight: 0.4 },
  { sku: "BCH-012", name: "Cooler Bag Insulated 24L", category: "Beach Essentials", subcategory: "Coolers", price: 58.00, rentable: true, dailyRental: 4.85, sizes: "16 L, 24 L, 40 L", colors: "Blue", onHand: 8, weight: 1.2 },

  // ── Fishing ─────────────────────────────────────────────────────────────────
  { sku: "FSH-001", name: "Saltwater Spinning Rod 7ft", category: "Fishing", subcategory: "Rods", price: 98.00, rentable: true, dailyRental: 7.65, sizes: "", colors: "", onHand: 15, weight: 0.8 },
  { sku: "FSH-002", name: "Telescopic Travel Rod", category: "Fishing", subcategory: "Rods", price: 64.99, rentable: true, dailyRental: 6.08, sizes: "", colors: "", onHand: 26, weight: 0.55 },
  { sku: "FSH-003", name: "Spinning Reel 4000", category: "Fishing", subcategory: "Reels", price: 84.00, rentable: false, dailyRental: null, sizes: "", colors: "", onHand: 37, weight: 0.45 },
  { sku: "FSH-004", name: "Tackle Box Deluxe", category: "Fishing", subcategory: "Tackle", price: 49.99, rentable: false, dailyRental: null, sizes: "", colors: "", onHand: 37, weight: 1.1 },
  { sku: "FSH-005", name: "Live Bait — Shrimp (lb)", category: "Fishing", subcategory: "Bait", price: 6.99, rentable: false, dailyRental: null, sizes: "", colors: "", onHand: 8, weight: 0.45 },
  { sku: "FSH-006", name: "Live Bait — Squid (lb)", category: "Fishing", subcategory: "Bait", price: 7.99, rentable: false, dailyRental: null, sizes: "", colors: "", onHand: 18, weight: 0.45 },
  { sku: "FSH-007", name: "Lure Pack Tropical (12pc)", category: "Fishing", subcategory: "Tackle", price: 22.99, rentable: false, dailyRental: null, sizes: "", colors: "", onHand: 33, weight: 0.2 },
  { sku: "FSH-008", name: "Cast Net 8ft", category: "Fishing", subcategory: "Nets", price: 45.00, rentable: false, dailyRental: null, sizes: "", colors: "", onHand: 34, weight: 0.9 },

  // ── Apparel ─────────────────────────────────────────────────────────────────
  { sku: "APP-001", name: "Tide & Tempo Logo Tee", category: "Apparel", subcategory: "Shirts", price: 24.99, rentable: false, dailyRental: null, sizes: "L, M, S, XL, XS", colors: "Teal", onHand: 19, weight: 0.2 },
  { sku: "APP-002", name: "Apo Island Souvenir Tee", category: "Apparel", subcategory: "Shirts", price: 26.99, rentable: false, dailyRental: null, sizes: "L, M, S, XL, XS", colors: "Sand", onHand: 28, weight: 0.2 },
  { sku: "APP-003", name: "Boardshorts — Mens", category: "Apparel", subcategory: "Bottoms", price: 44.99, rentable: false, dailyRental: null, sizes: "28, 30, 32, 34, 36, 38, 40", colors: "Navy", onHand: 32, weight: 0.3 },
  { sku: "APP-004", name: "Bikini Set — Womens", category: "Apparel", subcategory: "Swimwear", price: 54.00, rentable: false, dailyRental: null, sizes: "L, M, S, XL, XS", colors: "Aqua, Black, Coral, Tropical Print", onHand: 25, weight: 0.2 },
  { sku: "APP-005", name: "One-Piece Swimsuit", category: "Apparel", subcategory: "Swimwear", price: 58.00, rentable: false, dailyRental: null, sizes: "L, M, S, XL", colors: "Black, Coral, Navy", onHand: 15, weight: 0.25 },
  { sku: "APP-006", name: "UV Hat Wide Brim", category: "Apparel", subcategory: "Hats", price: 28.00, rentable: false, dailyRental: null, sizes: "S/M, L/XL", colors: "Black, Natural", onHand: 39, weight: 0.15 },
  { sku: "APP-007", name: "Flip Flops Tropical", category: "Apparel", subcategory: "Footwear", price: 14.99, rentable: false, dailyRental: null, sizes: "K2-4, W6-7, W8-9, M9-10, M11-12", colors: "Tropical", onHand: 22, weight: 0.3 },
  { sku: "WET-002", name: "Rashguard Long Sleeve", category: "Apparel", subcategory: "Rashguards", price: 32.99, rentable: false, dailyRental: null, sizes: "L, M, S, XL", colors: "Coral, Navy", onHand: 36, weight: 0.3 },
] as const;

const DESCRIPTIONS: Record<string, string> = {
  "FIN-001": "Full-foot open-heel fins built for reef dives and snorkel sessions. Stiff blade delivers powerful thrust with minimal effort — great for fighting light currents around Apo Island.",
  "FIN-002": "Compact travel fins that pack flat so they don't eat your luggage. Softer blade than dive fins, ideal for snorkeling at a relaxed pace.",
  "FIN-003": "Bright aqua fins sized for little feet. Soft rubber blade makes kicking easy for kids exploring shallow reef areas.",
  "SNK-001": "Wide-view tempered-glass mask with silicone skirt for a comfortable seal. The go-to choice for first-time snorkelers visiting the reef.",
  "SNK-002": "Anti-fog coating on the tempered lens keeps your view crystal clear even on long dives. Low-volume design reduces drag.",
  "SNK-003": "Complete set for young snorkelers: kid-sized mask, dry-top snorkel, and short fins. Everything fits in the included mesh bag.",
  "SNK-004": "Adult set with pro anti-fog mask, purge-valve snorkel, and lightweight fins. Great value for guests who want one kit that covers everything.",
  "SNK-005": "Dry-top valve seals automatically when submerged so you resurface with a clear tube. Comfortable mouthpiece for long sessions.",
  "WET-001": "3mm neoprene shorty that keeps you warm in the Visayan Sea without overheating in tropical conditions. Front zip, UV-resistant coating.",
  "KIT-001": "Everything a beginner needs to start kitesurfing: kite, bar, lines, harness, and board. Available in three kite sizes to match your weight and the wind.",
  "KIT-002": "Waist harness with padded lumbar support and stainless spreader bar. Fits over a rashguard or wetsuit.",
  "SUR-001": "7'2 funboard is the sweet spot between a longboard's stability and a shortboard's maneuverability. Polyester glass layup.",
  "SUR-002": "Classic 9'0 noserider longboard. Wide, stable deck makes it the easiest board to learn on. Perfect for Apo's mellow reef breaks.",
  "SUR-003": "Soft-top foam deck is forgiving on wipeouts — the standard learning board. Available in three lengths to match rider height.",
  "SUR-004": "7mm urethane cord with swivel and Velcro ankle cuff. Choose the length that matches your board.",
  "SUR-005": "Tropical-formula wax stays tacky in water above 24°C. One bar covers a full board.",
  "SUR-006": "Skimboard with fiberglass bottom for speed across wet sand. Concave rails help with spin tricks.",
  "BCH-001": "Bright-colored shovel and bucket set for hours of castle-building. Stackable for easy packing.",
  "BCH-002": "Classic inflatable beach ball. Deflates flat for the flight home.",
  "BCH-003": "100% cotton towel in three tropical prints. Generous 80x160 cm size.",
  "BCH-004": "Ultra-absorbent microfiber dries 3× faster than cotton. Doubles as a sarong or picnic blanket.",
  "BCH-005": "7ft wind-resistant umbrella with UV50+ canopy. Screw-in sand anchor included.",
  "BCH-006": "One-person tent that pops open in seconds and folds back into a disc. SPF 50+ fabric, mesh windows for airflow.",
  "BCH-007": "Reef-safe formula with mineral filters — no oxybenzone or octinoxate. SPF 50, water-resistant 80 minutes.",
  "BCH-008": "Pure aloe vera gel with vitamin E. Soothes sun-exposed skin and works as a post-dive moisturizer.",
  "BCH-009": "Polarized lenses cut glare off the water. Available in six frame and lens combinations.",
  "BCH-010": "Universal-fit waterproof pouch seals with a roll-top closure. Touch-sensitive window for your screen.",
  "BCH-011": "Rubber-soled water shoes protect feet on rocky reef entries and exits. Drains fast and dries faster.",
  "BCH-012": "Insulated bag keeps drinks cold for 8 hours. Available in 16 L, 24 L, and 40 L.",
  "FSH-001": "7ft medium-heavy spinning rod rated for 15-40 lb line. Built for Visayan saltwater species.",
  "FSH-002": "Collapses to 55 cm for travel. Full extension 210 cm with carbon-fibre blanks.",
  "FSH-003": "4000-size reel with 6:1 gear ratio and 10 stainless ball bearings. Front drag system.",
  "FSH-004": "Three-tray organizer with 28 adjustable compartments. Waterproof lid seal.",
  "FSH-005": "Fresh live shrimp sourced daily from local fishermen. Sold by the pound.",
  "FSH-006": "Fresh squid sourced daily. Effective bait for reef species and pelagic fish.",
  "FSH-007": "12-piece assortment of jigs, spoons, and poppers in tropical color patterns that work well in Philippine waters.",
  "FSH-008": "Hand-tied cast net with 8ft radius. 3/8-inch mesh suitable for baitfish and shrimp.",
  "APP-001": "Soft 180-gsm cotton tee with the Rusti Shack wave logo on the chest. A wearable piece of Apo Island.",
  "APP-002": "Souvenir tee featuring Apo Island's iconic lighthouse. Printed on sand-colored ring-spun cotton.",
  "APP-003": "Quick-dry boardshorts with elastic waist, drawstring, and velcro fly. 4-way stretch fabric.",
  "APP-004": "Two-piece set with underwire-free top and full-coverage bottom. Mix-and-match colors available.",
  "APP-005": "Sporty one-piece with built-in shelf bra and UPF 30 protection.",
  "APP-006": "Wide-brim hat with 360° UPF 50+ coverage. Crushable for packing.",
  "APP-007": "Lightweight EVA sole with tropical-print straps. Worn on the beach and beyond.",
  "WET-002": "Long-sleeve rashguard with UPF 50+ protection. Flatlock seams prevent chafing during long surf sessions.",
};

export const products: Product[] = RAW_PRODUCTS.map((p) => ({
  sku: p.sku,
  slug: toSlug(p.sku),
  name: p.name,
  category: p.category as Category,
  subcategory: p.subcategory,
  price: p.price,
  rentable: p.rentable,
  dailyRental: p.dailyRental,
  sizes: parseSizes(p.sizes),
  colors: parseColors(p.colors),
  onHand: p.onHand,
  weight: p.weight,
  description: DESCRIPTIONS[p.sku] ?? `${p.name} — available at The Rusti Shack on Apo Island.`,
}));

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
}
