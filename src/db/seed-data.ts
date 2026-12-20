export type SeedCategory = {
  slug: string;
  name: string;
  tagline: string;
  emoji: string;
  imageUrl: string | null;
  sortOrder: number;
};

export type SeedProduct = {
  slug: string;
  name: string;
  categorySlug: string;
  sizeLabel: string;
  pricePaise: number | null;
  description: string;
  imageUrl: string | null;
  badge: string | null;
  placeholder: boolean;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  festive: boolean;
  active: boolean;
  stock: number;
  sortOrder: number;
};

export const seedCategories: SeedCategory[] = [
  { slug: "chunri", name: "Chunri", tagline: "Chunri & dupatta with zari borders", emoji: "🧣", imageUrl: "/images/chunri.jpg", sortOrder: 1 },
  { slug: "laddu-gopal", name: "Laddu Gopal", tagline: "Idols, poshak & ornaments", emoji: "🪔", imageUrl: "/images/laddu-gopal.jpg", sortOrder: 2 },
  { slug: "ganesh", name: "Ganesh", tagline: "Ganesh idols, poshak & accessories", emoji: "🐘", imageUrl: null, sortOrder: 3 },
  { slug: "lakshmi", name: "Lakshmi", tagline: "Lakshmi idols, chunri & yantra", emoji: "🪙", imageUrl: null, sortOrder: 4 },
  { slug: "poshak", name: "Poshak", tagline: "Deity clothing & poshak sets", emoji: "👗", imageUrl: null, sortOrder: 5 },
  { slug: "jhanda", name: "Jhanda", tagline: "Flags, stands & temple décor", emoji: "🚩", imageUrl: null, sortOrder: 6 },
  { slug: "mala", name: "Mala", tagline: "Rudraksha, tulsi & sphatik malas", emoji: "📿", imageUrl: null, sortOrder: 7 },
  { slug: "aasan", name: "Aasan", tagline: "Prayer mats & seating", emoji: "🟫", imageUrl: null, sortOrder: 8 },
  { slug: "sindoor", name: "Sindoor", tagline: "Sindoor & kumkum packs", emoji: "🔴", imageUrl: null, sortOrder: 9 },
  { slug: "roli", name: "Roli", tagline: "Roli for tilak & pooja", emoji: "🟥", imageUrl: null, sortOrder: 10 },
  { slug: "moli", name: "Moli", tagline: "Kalawa & sacred threads", emoji: "🧵", imageUrl: null, sortOrder: 11 },
  { slug: "kapoor", name: "Kapoor", tagline: "Camphor for aarti & havan", emoji: "🤍", imageUrl: null, sortOrder: 12 },
  { slug: "dhoop", name: "Dhoop", tagline: "Dhoop sticks & cones", emoji: "🕯️", imageUrl: null, sortOrder: 13 },
  { slug: "agarbatti", name: "Agarbatti", tagline: "Incense sticks & holders", emoji: "🪔", imageUrl: null, sortOrder: 14 },
  { slug: "other-puja-samagri", name: "Other Puja Samagri", tagline: "Thali, kalash, jal & pooja kits", emoji: "🍽️", imageUrl: null, sortOrder: 15 },
];

const PLACEHOLDER_DESCRIPTION =
  "Placeholder listing for the Sureka Chunri demo catalogue. Replace the product name, size, photo and price with real shop inventory before going live.";

type Extra = Partial<
  Pick<
    SeedProduct,
    | "pricePaise"
    | "description"
    | "imageUrl"
    | "badge"
    | "featured"
    | "bestSeller"
    | "newArrival"
    | "festive"
    | "stock"
  >
>;

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function product(
  name: string,
  categorySlug: string,
  sizeLabel: string,
  extra: Extra = {},
): Omit<SeedProduct, "slug" | "sortOrder" | "placeholder" | "active"> {
  return {
    name,
    categorySlug,
    sizeLabel,
    pricePaise: null,
    description: PLACEHOLDER_DESCRIPTION,
    imageUrl: null,
    badge: null,
    featured: false,
    bestSeller: false,
    newArrival: false,
    festive: false,
    stock: 0,
    ...extra,
  };
}

const rawProducts = [
  // Chunri
  product("Chunri — Red with Gold Zari Border", "chunri", "Free size", { featured: true, bestSeller: true, festive: true, badge: "Bestseller" }),
  product("Chunri — Maroon with Temple Motif", "chunri", "Free size", { featured: true }),
  product("Chunri — Pink with Gotta Patti Work", "chunri", "Free size", { newArrival: true }),
  product("Chunri — Yellow with Kundan Border", "chunri", "Free size", { festive: true }),

  // Laddu Gopal
  product("Laddu Gopal Idol — Small", "laddu-gopal", "1 pc", { featured: true, bestSeller: true, badge: "Bestseller" }),
  product("Laddu Gopal Poshak Set", "laddu-gopal", "1 set", { featured: true }),
  product("Laddu Gopal Mukut & Ornaments", "laddu-gopal", "1 set", { newArrival: true }),
  product("Laddu Gopal Singhasan", "laddu-gopal", "1 pc", { festive: true }),

  // Ganesh
  product("Ganesh Idol — Clay", "ganesh", "1 pc", { featured: true, festive: true }),
  product("Ganesh Chunri & Poshak", "ganesh", "1 set", { bestSeller: true }),
  product("Ganesh Mala & Ornaments", "ganesh", "1 set", {}),
  product("Ganesh Idol — Brass", "ganesh", "1 pc", { newArrival: true }),

  // Lakshmi
  product("Lakshmi Idol — Brass", "lakshmi", "1 pc", { featured: true }),
  product("Lakshmi Chunri & Poshak", "lakshmi", "1 set", { festive: true }),
  product("Lakshmi Yantra Frame", "lakshmi", "1 pc", {}),
  product("Lakshmi-Ganesh Pair", "lakshmi", "1 pair", { bestSeller: true }),

  // Poshak
  product("Poshak Set — Cotton", "poshak", "1 set", { bestSeller: true }),
  product("Poshak Set — Silk Blend", "poshak", "1 set", { featured: true }),
  product("Poshak with Zari Border", "poshak", "1 set", { newArrival: true }),
  product("Poshak Set — Festive Collection", "poshak", "1 set", { festive: true }),

  // Jhanda
  product("Jhanda — Cloth", "jhanda", "1 pc", {}),
  product("Jhanda — Brass Stand", "jhanda", "1 pc", {}),
  product("Jhanda — Wooden Handle", "jhanda", "1 pc", { newArrival: true }),

  // Mala
  product("Rudraksha Mala", "mala", "108 beads", { featured: true, bestSeller: true }),
  product("Tulsi Mala", "mala", "108 beads", {}),
  product("Sphatik Mala", "mala", "108 beads", {}),
  product("Kaudi Mala", "mala", "1 pc", { newArrival: true }),

  // Aasan
  product("Aasan — Cotton", "aasan", "1 pc", {}),
  product("Aasan — Silk with Zari", "aasan", "1 pc", { featured: true }),
  product("Aasan — Velvet", "aasan", "1 pc", { festive: true }),

  // Sindoor
  product("Sindoor — 10 g", "sindoor", "10 g", { bestSeller: true }),
  product("Sindoor — 25 g", "sindoor", "25 g", {}),
  product("Sindoor — 50 g", "sindoor", "50 g", {}),

  // Roli
  product("Roli — 20 g", "roli", "20 g", { bestSeller: true }),
  product("Roli — 50 g", "roli", "50 g", {}),

  // Moli
  product("Moli (Kalawa) — 1 roll", "moli", "1 roll", { featured: true }),
  product("Moli (Kalawa) — Pack of 5", "moli", "5 rolls", { bestSeller: true }),

  // Kapoor
  product("Kapoor — 50 g", "kapoor", "50 g", {}),
  product("Kapoor — 100 g", "kapoor", "100 g", { newArrival: true }),

  // Dhoop
  product("Dhoop Sticks — 1 pack", "dhoop", "1 pack", {}),
  product("Dhoop Cones — 1 pack", "dhoop", "1 pack", { festive: true }),

  // Agarbatti
  product("Agarbatti — 100 g", "agarbatti", "100 g", { bestSeller: true }),
  product("Agarbatti — 250 g", "agarbatti", "250 g", {}),
  product("Agarbatti Holder — Brass", "agarbatti", "1 pc", { newArrival: true }),

  // Other Puja Samagri
  product("Puja Thali Set", "other-puja-samagri", "1 set", { featured: true, bestSeller: true, festive: true }),
  product("Kalash Set", "other-puja-samagri", "1 set", {}),
  product("Ganga Jal — 100 ml", "other-puja-samagri", "100 ml", {}),
  product("Puja Samagri Kit", "other-puja-samagri", "1 kit", { featured: true, festive: true }),
];

export const seedProducts: SeedProduct[] = rawProducts.map((item, index) => ({
  ...item,
  slug: slugify(item.name),
  placeholder: true,
  active: true,
  sortOrder: index + 1,
}));
