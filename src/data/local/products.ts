import type { Product } from "../schemas/product";

// SAMPLE PRODUCTS. Every name, scent, price and size here is invented to build the shop.
// The photos are the client's own. Other brands were removed and the sample names put on the labels.
// Replace them with the client's real list and set isPlaceholder to false.

type Sample = Omit<
  Product,
  "id" | "code" | "slug" | "variants" | "images" | "featured" | "isPlaceholder"
> & {
  number: number;
  prices: [small: number, medium: number, large: number];
  featured?: boolean;
  unavailable?: number[];
};

const sizes = [3, 6, 12];

const samples: Sample[] = [
  {
    number: 1,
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
    arrival: "back",
    prices: [55, 95, 170],
    featured: true,
  },
  {
    number: 3,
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
    arrival: "back",
    prices: [45, 80, 145],
    featured: true,
  },
  {
    number: 5,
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
    arrival: "new",
    prices: [40, 70, 125],
  },
  {
    number: 6,
    name: "Night Oud",
    family: "oud",
    audience: "men",
    moods: ["evening", "special", "winter"],
    summary: "Deep oud with leather and spice.",
    description: "Dark polished wood, worn leather and a pinch of spice. A little goes a long way.",
    strength: "strong",
    notes: { top: ["Black pepper"], heart: ["Leather", "Clove"], base: ["Oud", "Sandalwood"] },
    liquidColor: "#542410",
    arrival: "back",
    prices: [75, 135, 245],
    featured: true,
  },
  {
    number: 8,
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
    arrival: "back",
    prices: [45, 80, 145],
  },
  {
    number: 10,
    name: "Pale Iris",
    family: "musk",
    audience: "women",
    moods: ["office", "daily"],
    summary: "Powdery iris, cool and elegant.",
    description: "Soft powder, cool petals and clean musk. Quiet, neat and polished.",
    strength: "light",
    notes: { top: ["Pear"], heart: ["Iris", "Violet"], base: ["Musk", "Cashmere wood"] },
    liquidColor: "#c79a6b",
    arrival: "new",
    prices: [50, 90, 160],
  },
  {
    number: 11,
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
    number: 12,
    name: "Sandal Road",
    family: "woody",
    audience: "unisex",
    moods: ["office", "special", "winter"],
    summary: "Creamy sandalwood with gentle spice.",
    description: "Smooth sandalwood carried by nutmeg and a little incense. Warm, calm and close.",
    strength: "moderate",
    notes: { top: ["Nutmeg"], heart: ["Incense"], base: ["Sandalwood", "Amber"] },
    liquidColor: "#9a5216",
    arrival: "new",
    prices: [60, 105, 190],
  },
];

export const localProducts: Product[] = samples.map(
  ({ number, prices, unavailable = [], featured = false, ...sample }) => {
    const code = `GP-${String(number).padStart(4, "0")}`;
    const slug = sample.name.toLowerCase().replaceAll(" ", "-");
    return {
      ...sample,
      id: `sample-${number}`,
      code,
      slug,
      featured,
      variants: sizes.map((sizeMl, i) => ({
        id: `${code.toLowerCase()}-${sizeMl}ml`,
        sizeMl,
        priceMinor: prices[i] * 100,
        available: !unavailable.includes(sizeMl),
      })),
      images: [
        {
          src: `/images/products/${slug}.webp`,
          alt: `Bottle of ${sample.name} with its ingredients`,
        },
      ],
      isPlaceholder: true,
    };
  },
);
