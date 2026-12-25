import type { Product } from "../schemas/product";

// SAMPLE PRODUCTS. Every name, scent, price and size here is invented to build the shop.
// Replace them with the client's real list and set isPlaceholder to false.

type Sample = Omit<
  Product,
  "id" | "code" | "slug" | "variants" | "images" | "featured" | "isPlaceholder"
> & {
  prices: [small: number, medium: number, large: number];
  featured?: boolean;
  unavailable?: number[];
};

const sizes = [3, 6, 12];

const samples: Sample[] = [
  {
    name: "Smoked Rose",
    family: "floral",
    audience: "unisex",
    moods: ["evening", "special", "winter"],
    summary: "Dark rose over smoky oud.",
    description:
      "A deep red rose with its petals still damp, set against dry smoke. It opens softly and grows warmer through the evening.",
    strength: "strong",
    notes: { top: ["Saffron", "Pink pepper"], heart: ["Rose"], base: ["Oud", "Patchouli"] },
    liquidColor: "#8e2f1c",
    prices: [55, 95, 170],
    featured: true,
  },
  {
    name: "Quiet Linen",
    family: "musk",
    audience: "unisex",
    moods: ["daily", "office", "summer"],
    summary: "Clean cotton and soft white musk.",
    description:
      "The calm of freshly washed sheets drying in the sun. It stays close to the skin and suits any day of the week.",
    strength: "light",
    notes: { top: ["Bergamot"], heart: ["Cotton flower", "Lily"], base: ["White musk"] },
    liquidColor: "#dcb65a",
    prices: [40, 70, 125],
  },
  {
    name: "Desert Amber",
    family: "amber",
    audience: "unisex",
    moods: ["evening", "winter"],
    summary: "Warm resin with a trace of honey.",
    description:
      "Golden resins and a little honey, like sand that holds the heat after sunset. Smooth, warm and easy to wear.",
    strength: "moderate",
    notes: { top: ["Cardamom"], heart: ["Honey", "Labdanum"], base: ["Amber", "Vanilla"] },
    liquidColor: "#b5651d",
    prices: [45, 80, 145],
    featured: true,
  },
  {
    name: "Cedar Rain",
    family: "woody",
    audience: "men",
    moods: ["daily", "office"],
    summary: "Wet cedar after a storm.",
    description:
      "Cool air, green leaves and the clean dry scent of cedar. Fresh at first, then steady and woody.",
    strength: "moderate",
    notes: { top: ["Juniper", "Mint"], heart: ["Cedar"], base: ["Vetiver", "Moss"] },
    liquidColor: "#a07a2c",
    prices: [45, 80, 145],
  },
  {
    name: "Bitter Orange",
    family: "citrus",
    audience: "unisex",
    moods: ["daily", "summer"],
    summary: "Orange peel, leaves and all.",
    description:
      "Sharp peel, green leaves and white blossom from the same tree. Bright and lively from the first moment.",
    strength: "light",
    notes: { top: ["Bitter orange", "Petitgrain"], heart: ["Neroli"], base: ["Light woods"] },
    liquidColor: "#d98a1f",
    prices: [40, 70, 125],
  },
  {
    name: "Night Oud",
    family: "oud",
    audience: "men",
    moods: ["evening", "special", "winter"],
    summary: "Deep oud with leather and spice.",
    description: "Dark polished wood, worn leather and a pinch of spice. A little goes a long way.",
    strength: "strong",
    notes: { top: ["Black pepper"], heart: ["Leather", "Clove"], base: ["Oud", "Sandalwood"] },
    liquidColor: "#542410",
    prices: [75, 135, 245],
    featured: true,
  },
  {
    name: "Salt Garden",
    family: "fresh",
    audience: "unisex",
    moods: ["daily", "summer"],
    summary: "Sea air drifting over herbs.",
    description:
      "Sea salt and warm stones, with sage and rosemary growing between them. Airy, clean and a little wild.",
    strength: "light",
    notes: { top: ["Sea salt", "Lemon"], heart: ["Sage", "Rosemary"], base: ["Driftwood"] },
    liquidColor: "#cbb173",
    prices: [40, 70, 125],
    unavailable: [12],
  },
  {
    name: "Vanilla Husk",
    family: "gourmand",
    audience: "women",
    moods: ["evening", "winter"],
    summary: "Dark vanilla, more wood than sugar.",
    description:
      "The whole vanilla pod, not the dessert. Dry, woody and slightly smoky, with a soft sweet centre.",
    strength: "moderate",
    notes: { top: ["Almond"], heart: ["Vanilla pod"], base: ["Tonka", "Guaiac wood"] },
    liquidColor: "#7c4413",
    prices: [45, 80, 145],
  },
  {
    name: "Jasmine Hour",
    family: "floral",
    audience: "women",
    moods: ["evening", "special", "summer"],
    summary: "Jasmine as it opens after dark.",
    description:
      "Creamy white flowers at the hour when they are strongest. Rich but never heavy, with a hint of green.",
    strength: "moderate",
    notes: { top: ["Green leaves"], heart: ["Jasmine", "Tuberose"], base: ["Sandalwood"] },
    liquidColor: "#cf9430",
    prices: [55, 95, 170],
    featured: true,
  },
  {
    name: "Pale Iris",
    family: "musk",
    audience: "women",
    moods: ["office", "daily"],
    summary: "Powdery iris, cool and elegant.",
    description: "Soft powder, cool petals and clean musk. Quiet, neat and polished.",
    strength: "light",
    notes: { top: ["Pear"], heart: ["Iris", "Violet"], base: ["Musk", "Cashmere wood"] },
    liquidColor: "#c79a6b",
    prices: [50, 90, 160],
  },
  {
    name: "Green Fig",
    family: "fresh",
    audience: "unisex",
    moods: ["daily", "summer"],
    summary: "Fig leaves, milk and shade.",
    description:
      "Broken fig leaves and creamy sap under a shady tree. Green at first, then soft and milky.",
    strength: "light",
    notes: { top: ["Fig leaf"], heart: ["Green fig", "Coconut milk"], base: ["Fig wood"] },
    liquidColor: "#a8963a",
    prices: [45, 80, 145],
    unavailable: [3, 6, 12],
  },
  {
    name: "Sandal Road",
    family: "woody",
    audience: "unisex",
    moods: ["office", "special", "winter"],
    summary: "Creamy sandalwood with gentle spice.",
    description: "Smooth sandalwood carried by nutmeg and a little incense. Warm, calm and close.",
    strength: "moderate",
    notes: { top: ["Nutmeg"], heart: ["Incense"], base: ["Sandalwood", "Amber"] },
    liquidColor: "#9a5216",
    prices: [60, 105, 190],
  },
];

export const localProducts: Product[] = samples.map(
  ({ prices, unavailable = [], featured = false, ...sample }, index) => {
    const code = `GP-${String(index + 1).padStart(4, "0")}`;
    const slug = sample.name.toLowerCase().replaceAll(" ", "-");
    return {
      ...sample,
      id: `sample-${index + 1}`,
      code,
      slug,
      featured,
      variants: sizes.map((sizeMl, i) => ({
        id: `${code.toLowerCase()}-${sizeMl}ml`,
        sizeMl,
        priceMinor: prices[i] * 100,
        available: !unavailable.includes(sizeMl),
      })),
      images: [{ src: `/images/bottles/${slug}.webp`, alt: `Glass bottle of ${sample.name}` }],
      isPlaceholder: true,
    };
  },
);
