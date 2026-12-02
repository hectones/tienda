export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  price: number;
  image: string;
  background: string;
};

export const categories = [
  {
    id: "MTG",
    name: "Magic: The Gathering",
    image: "/categories/mtg.png",
  },
  {
    id: "YGO",
    name: "Yu-Gi-Oh!",
    image: "/categories/ygo.png",
  },
  {
    id: "RTB",
    name: "Riftbound",
    image: "/categories/rtb.png",
  },
  {
    id: "OPE",
    name: "One Piece",
    image: "/categories/ope.png",
  },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export const products: Product[] = [
  {
    id: "mtg-reality-fracture-bundle",
    name: "Reality Fracture Bundle",
    category: "MTG",
    description:
      "A handmade-feel ceramic mug for slow mornings, afternoon tea, and everything in between.",
    price: 24,
    image: "/products/mtg-bundle.png",
    background: "bg-white",
  },
  {
    id: "ygo-lengendary-bundle",
    name: "Legendary Collection Bundle",
    category: "YGO",
    description:
      "A sturdy everyday tote with room for your market finds, books, and daily essentials.",
    price: 32,
    image: "/products/ygo-bundle.png",
    background: "bg-white",
  },
  {
    id: "rtb-vendetta-bundle",
    name: "Vendetta Bundle",
    category: "RTB",
    description:
      "A cheerful, easy-care plant to bring a little green to your desk or favorite shelf.",
    price: 18,
    image: "/products/rtb-bundle.png",
    background: "bg-white",
  },
  {
    id: "ope-one-piece-bundle",
    name: "One Piece Bundle",
    category: "OPE",
    description:
      "A cheerful, easy-care plant to bring a little green to your desk or favorite shelf.",
    price: 18,
    image: "/products/ope-bundle.png",
    background: "bg-white",
  },
  {
    id: "mtg-reality-fracture-bundle2",
    name: "Reality Fracture Bundle",
    category: "MTG",
    description:
      "A handmade-feel ceramic mug for slow mornings, afternoon tea, and everything in between.",
    price: 24,
    image: "/products/mtg-bundle.png",
    background: "bg-white",
  },
  {
    id: "ygo-lengendary-bundle2",
    name: "Legendary Collection Bundle",
    category: "YGO",
    description:
      "A sturdy everyday tote with room for your market finds, books, and daily essentials.",
    price: 32,
    image: "/products/ygo-bundle.png",
    background: "bg-white",
  },
  {
    id: "rtb-vendetta-bundle2",
    name: "Vendetta Bundle",
    category: "RTB",
    description:
      "A cheerful, easy-care plant to bring a little green to your desk or favorite shelf.",
    price: 18,
    image: "/products/rtb-bundle.png",
    background: "bg-white",
  },
  {
    id: "ope-one-piece-bundle2",
    name: "One Piece Bundle",
    category: "OPE",
    description:
      "A cheerful, easy-care plant to bring a little green to your desk or favorite shelf.",
    price: 18,
    image: "/products/ope-bundle.png",
    background: "bg-white",
  },
  {
    id: "mtg-reality-fracture-bundle3",
    name: "Reality Fracture Bundle",
    category: "MTG",
    description:
      "A handmade-feel ceramic mug for slow mornings, afternoon tea, and everything in between.",
    price: 24,
    image: "/products/mtg-bundle.png",
    background: "bg-white",
  },
  {
    id: "ygo-lengendary-bundle3",
    name: "Legendary Collection Bundle",
    category: "YGO",
    description:
      "A sturdy everyday tote with room for your market finds, books, and daily essentials.",
    price: 32,
    image: "/products/ygo-bundle.png",
    background: "bg-white",
  },
  {
    id: "rtb-vendetta-bundle3",
    name: "Vendetta Bundle",
    category: "RTB",
    description:
      "A cheerful, easy-care plant to bring a little green to your desk or favorite shelf.",
    price: 18,
    image: "/products/rtb-bundle.png",
    background: "bg-white",
  },
  {
    id: "ope-one-piece-bundle3",
    name: "One Piece Bundle",
    category: "OPE",
    description:
      "A cheerful, easy-care plant to bring a little green to your desk or favorite shelf.",
    price: 18,
    image: "/products/ope-bundle.png",
    background: "bg-white",
  },
];
