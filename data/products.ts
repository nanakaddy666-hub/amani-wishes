import { Product } from "@/types";

export const PRODUCTS: Product[] = [
  // ── Women ──────────────────────────────────────────────────
  {
    id: "w1", name: "Rose Oud Intense", category: "women",
    description: "A rich blend of Bulgarian rose and aged oud wood, wrapped in soft musk and warm amber.",
    price: 42, badge: "Bestseller", icon: "✿",
    sizes: ["3ml", "5ml", "8ml", "10ml", "12ml"],
  },
  {
    id: "w2", name: "Velvet Jasmine", category: "women",
    description: "Delicate jasmine petals over creamy sandalwood and vanilla. Light, feminine, timeless.",
    price: 38, badge: null, icon: "❀",
    sizes: ["3ml", "5ml", "8ml", "10ml"],
  },
  {
    id: "w3", name: "Iris Noir", category: "women",
    description: "Dark iris and violet leaf with a heart of patchouli and warm vetiver.",
    price: 45, badge: "New", icon: "✾",
    sizes: ["5ml", "8ml", "10ml", "12ml"],
  },
  {
    id: "w4", name: "Silk & Saffron", category: "women",
    description: "Opulent saffron meets powdery iris and sensual musks for a truly luxurious experience.",
    price: 55, badge: null, icon: "✽",
    sizes: ["3ml", "5ml", "8ml"],
  },
  {
    id: "w5", name: "White Gardenia", category: "women",
    description: "Fresh gardenia blooms lifted by citrus and anchored by white cedar and clean musk.",
    price: 36, badge: null, icon: "✿",
    sizes: ["3ml", "5ml", "8ml", "10ml", "12ml"],
  },
  {
    id: "w6", name: "Oud Ambre", category: "women",
    description: "A smoky oud accord deepened by amber resin and warm spice. Mysteriously elegant.",
    price: 60, badge: "Limited", icon: "❋",
    sizes: ["5ml", "10ml", "12ml"],
  },

  // ── Men ────────────────────────────────────────────────────
  {
    id: "m1", name: "Black Cedar", category: "men",
    description: "Dark cedar, black pepper, and leather accords over a base of vetiver and patchouli.",
    price: 44, badge: "Bestseller", icon: "◈",
    sizes: ["3ml", "5ml", "8ml", "10ml", "12ml"],
  },
  {
    id: "m2", name: "Aqua Royale", category: "men",
    description: "Crisp marine notes with grapefruit, cardamom, and a woody amber drydown.",
    price: 38, badge: null, icon: "◇",
    sizes: ["5ml", "8ml", "10ml"],
  },
  {
    id: "m3", name: "Tobacco & Oud", category: "men",
    description: "Warm tobacco leaf intertwined with aged oud, dark musk, and creamy sandalwood.",
    price: 52, badge: "New", icon: "◆",
    sizes: ["3ml", "5ml", "8ml", "10ml", "12ml"],
  },
  {
    id: "m4", name: "Grey Vetiver", category: "men",
    description: "Elegant grey vetiver with bergamot, grapefruit zest, and a smooth cedar finish.",
    price: 40, badge: null, icon: "◉",
    sizes: ["5ml", "8ml", "10ml"],
  },
  {
    id: "m5", name: "Midnight Spice", category: "men",
    description: "Intense saffron and cinnamon over a resinous oud and amber core. Boldly sensual.",
    price: 48, badge: "Limited", icon: "◈",
    sizes: ["3ml", "5ml", "10ml", "12ml"],
  },

  // ── Body ───────────────────────────────────────────────────
  {
    id: "b1", name: "Rose Body Mist", category: "body",
    description: "A light, refreshing rose and peony body mist for all-day softness and delicate fragrance.",
    price: 22, badge: null, icon: "✿",
    sizes: ["100ml", "200ml", "300ml"],
  },
  {
    id: "b2", name: "Oud Body Lotion", category: "body",
    description: "Rich moisturising lotion infused with oud and amber. Leaves skin silky and deeply scented.",
    price: 28, badge: "Bestseller", icon: "◎",
    sizes: ["150ml", "250ml"],
  },
  {
    id: "b3", name: "Velvet Body Scrub", category: "body",
    description: "Exfoliating sugar scrub with jasmine oil and shea butter for radiant, smooth skin.",
    price: 24, badge: null, icon: "❋",
    sizes: ["200ml", "350ml"],
  },
  {
    id: "b4", name: "Gold Body Oil", category: "body",
    description: "Lightweight dry oil with gold shimmer and a warm vanilla and sandalwood scent.",
    price: 32, badge: "New", icon: "◈",
    sizes: ["100ml", "150ml"],
  },

  // ── Hair ───────────────────────────────────────────────────
  {
    id: "h1", name: "Rose Hair Mist", category: "hair",
    description: "A fine-mist hair perfume with rose, jasmine, and soft musks that lasts all day.",
    price: 26, badge: null, icon: "✿",
    sizes: ["50ml", "100ml"],
  },
  {
    id: "h2", name: "Oud Hair Oil", category: "hair",
    description: "Nourishing argan-based hair oil lightly scented with oud and amber for shine and fragrance.",
    price: 30, badge: "Bestseller", icon: "◎",
    sizes: ["50ml", "100ml", "150ml"],
  },
  {
    id: "h3", name: "Jasmine Hair Mist", category: "hair",
    description: "Delicate jasmine and white musk hair mist that perfumes and softens hair effortlessly.",
    price: 24, badge: null, icon: "❀",
    sizes: ["50ml", "100ml"],
  },

  // ── Makeup ─────────────────────────────────────────────────
  {
    id: "mu1", name: "Velvet Lip Rouge", category: "makeup", sub: "lipstick",
    description: "Rich, buildable lip colour in a creamy formula. Long-wearing and deeply pigmented.",
    price: 18, badge: "Bestseller", icon: "◉",
    sizes: ["3.5g"],
  },
  {
    id: "mu2", name: "Gloss Éclat", category: "makeup", sub: "lipgloss",
    description: "A glossy, plumping lip gloss with a mirror-shine finish and a touch of vanilla.",
    price: 14, badge: null, icon: "◇",
    sizes: ["5ml"],
  },
  {
    id: "mu3", name: "Nude Gloss", category: "makeup", sub: "lipgloss",
    description: "Sheer, buildable gloss in a universally flattering nude-rose tone.",
    price: 14, badge: "New", icon: "◇",
    sizes: ["5ml"],
  },
  {
    id: "mu4", name: "Smoky Eye Palette", category: "makeup", sub: "eyeshadow",
    description: "12 blendable shades from matte beige to deep espresso, built for every occasion.",
    price: 32, badge: null, icon: "◈",
    sizes: ["one size"],
  },
  {
    id: "mu5", name: "Desert Glow Palette", category: "makeup", sub: "eyeshadow",
    description: "Warm terracotta and gold eyeshadow palette inspired by the Arabian desert at dusk.",
    price: 35, badge: "Limited", icon: "◈",
    sizes: ["one size"],
  },
  {
    id: "mu6", name: "Precision Liner", category: "makeup", sub: "eyes",
    description: "Ultra-fine felt-tip liner for precise, smudge-proof eye definition that lasts all day.",
    price: 16, badge: null, icon: "◆",
    sizes: ["0.5ml"],
  },
  {
    id: "mu7", name: "Lash Volume Mascara", category: "makeup", sub: "eyes",
    description: "Volumising mascara with a curved brush for lifted, bold lashes without clumping.",
    price: 18, badge: null, icon: "◆",
    sizes: ["8ml"],
  },
  {
    id: "mu8", name: "Lip Line & Define", category: "makeup", sub: "lips",
    description: "Creamy lip liner for precise definition, smudge-resistant with long-lasting wear.",
    price: 12, badge: null, icon: "◉",
    sizes: ["1.2g"],
  },
];

export const getProductsByCategory = (category: string) =>
  PRODUCTS.filter((p) => p.category === category);

export const getProductById = (id: string) =>
  PRODUCTS.find((p) => p.id === id);