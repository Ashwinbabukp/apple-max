export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface StorageOption {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewsCount: number;
  category:
    | "ALL IPHONES"
    | "18 SERIES"
    | "16 - 17"
    | "12 - 15"
    | "6s - 11"
    | "MAC & AUDIO";
  tags: string[];
  material: string;
  description: string;
  optionLabel: string;
  storageOptions: StorageOption[];
  colors: ProductColor[];
  image: string;
  gallery: string[];
  badgeText?: string;
}

export const CATEGORIES = [
  "ALL IPHONES",
  "18 SERIES",
  "16 - 17",
  "12 - 15",
  "6s - 11",
  "MAC & AUDIO",
] as const;

const IMG_PRO = "/images/apple/iphone-pro.jpg";
const IMG_HERO_PRO = "/images/apple/hero-iphone-pro.jpg";
const IMG_AIR = "/images/apple/iphone-air.jpg";
const IMG_17 = "/images/apple/iphone-17.jpg";

const PRO_GALLERY = [IMG_PRO, IMG_HERO_PRO, IMG_AIR, IMG_17];
const STD_GALLERY = [IMG_17, IMG_AIR, IMG_PRO, IMG_HERO_PRO];

export const PRODUCTS: Product[] = [
  // ==================== 18 SERIES ====================
  {
    id: "iphone-18-pro-max",
    name: "iPhone 18 Pro Max",
    price: 1199,
    rating: 4.9,
    reviewsCount: 540,
    category: "18 SERIES",
    tags: ["ALL IPHONES", "18 SERIES"],
    material: "Grade 5 Titanium",
    description:
      "Flagship 6.9-inch Super Retina XDR ProMotion display, A20 Pro chip, and 48MP triple-lens Fusion camera system.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "256GB", price: 1199 },
      { label: "512GB", price: 1399 },
      { label: "1TB", price: 1599 },
      { label: "2TB", price: 1899 },
    ],
    colors: [
      { name: "Desert Titanium", hex: "#C5A888", image: IMG_PRO },
      { name: "Natural Titanium", hex: "#8E8E93", image: IMG_HERO_PRO },
      { name: "Black Titanium", hex: "#1C1C1E", image: IMG_PRO },
    ],
    image: IMG_PRO,
    gallery: PRO_GALLERY,
    badgeText: "New arrivals",
  },
  {
    id: "iphone-18-pro",
    name: "iPhone 18 Pro",
    price: 1099,
    rating: 4.9,
    reviewsCount: 412,
    category: "18 SERIES",
    tags: ["ALL IPHONES", "18 SERIES"],
    material: "Grade 5 Titanium",
    description:
      "6.3-inch ProMotion OLED display with A20 Pro silicon, 5x optical tetraprism zoom, and spatial video capture.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "256GB", price: 1099 },
      { label: "512GB", price: 1299 },
      { label: "1TB", price: 1499 },
    ],
    colors: [
      { name: "Desert Titanium", hex: "#C5A888", image: IMG_HERO_PRO },
      { name: "Black Titanium", hex: "#1C1C1E", image: IMG_PRO },
      { name: "White Titanium", hex: "#E5E5EA", image: IMG_PRO },
    ],
    image: IMG_HERO_PRO,
    gallery: [IMG_HERO_PRO, IMG_PRO, IMG_AIR, IMG_17],
  },
  {
    id: "iphone-18-air",
    name: "iPhone 18 Air",
    price: 999,
    rating: 4.8,
    reviewsCount: 280,
    category: "18 SERIES",
    tags: ["ALL IPHONES", "18 SERIES"],
    material: "5.5mm Titanium",
    description:
      "Ultra-thin aerospace titanium frame with effortless weight, A20 chip, and all-day battery life.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "256GB", price: 999 },
      { label: "512GB", price: 1199 },
      { label: "1TB", price: 1399 },
    ],
    colors: [
      { name: "Sky Blue", hex: "#9BB5CE", image: IMG_AIR },
      { name: "Starlight", hex: "#E8E4DC", image: IMG_AIR },
      { name: "Space Black", hex: "#1D1D1F", image: IMG_AIR },
    ],
    image: IMG_AIR,
    gallery: [IMG_AIR, IMG_17, IMG_PRO],
  },
  {
    id: "iphone-18",
    name: "iPhone 18",
    price: 849,
    rating: 4.8,
    reviewsCount: 310,
    category: "18 SERIES",
    tags: ["ALL IPHONES", "18 SERIES"],
    material: "Ceramic Shield",
    description:
      "Color-infused glass back, 48MP Dual Fusion camera, Action button, and USB-C fast charging.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 849 },
      { label: "256GB", price: 949 },
      { label: "512GB", price: 1149 },
    ],
    colors: [
      { name: "Ultramarine", hex: "#4F6DF5", image: IMG_17 },
      { name: "Teal", hex: "#5FA8A0", image: IMG_17 },
      { name: "Black", hex: "#1C1C1E", image: IMG_17 },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },

  // ==================== 16 - 17 SERIES ====================
  {
    id: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    price: 1099,
    rating: 4.9,
    reviewsCount: 498,
    category: "16 - 17",
    tags: ["ALL IPHONES", "16 - 17"],
    material: "Titanium & A19 Pro",
    description:
      "6.9-inch OLED display, A19 Pro neural engine, and studio-grade 4K 120fps Dolby Vision video.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "256GB", price: 1099 },
      { label: "512GB", price: 1299 },
      { label: "1TB", price: 1499 },
    ],
    colors: [
      { name: "Natural Titanium", hex: "#8E8E93" },
      { name: "Black Titanium", hex: "#1C1C1E" },
    ],
    image: IMG_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-17-pro",
    name: "iPhone 17 Pro",
    price: 999,
    rating: 4.9,
    reviewsCount: 382,
    category: "16 - 17",
    tags: ["ALL IPHONES", "16 - 17"],
    material: "Titanium & A19 Pro",
    description:
      "Pro camera control, 48MP Ultra Wide, and hardware-accelerated ray tracing in a compact 6.3-inch chassis.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "256GB", price: 999 },
      { label: "512GB", price: 1199 },
      { label: "1TB", price: 1399 },
    ],
    colors: [
      { name: "Desert Titanium", hex: "#C5A888" },
      { name: "White Titanium", hex: "#E5E5EA" },
    ],
    image: IMG_HERO_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-17-air",
    name: "iPhone 17 Air",
    price: 899,
    rating: 4.8,
    reviewsCount: 215,
    category: "16 - 17",
    tags: ["ALL IPHONES", "16 - 17"],
    material: "Ultra-Thin Alloy",
    description:
      "Featherlight profile with edge-to-edge OLED clarity and single-lens 48MP computational photography.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 899 },
      { label: "256GB", price: 999 },
      { label: "512GB", price: 1199 },
    ],
    colors: [
      { name: "Sky Blue", hex: "#9BB5CE" },
      { name: "Midnight", hex: "#1D1D1F" },
    ],
    image: IMG_AIR,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-17",
    name: "iPhone 17",
    price: 799,
    rating: 4.8,
    reviewsCount: 344,
    category: "16 - 17",
    tags: ["ALL IPHONES", "16 - 17"],
    material: "Aerospace Aluminum",
    description:
      "6.1-inch Super Retina XDR display with Dynamic Island, A19 chip, and vibrant anodized finishes.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 799 },
      { label: "256GB", price: 899 },
      { label: "512GB", price: 1099 },
    ],
    colors: [
      { name: "Lavender", hex: "#B8A9C9" },
      { name: "Sage", hex: "#A3B18A" },
      { name: "Black", hex: "#1C1C1E" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    price: 1049,
    rating: 4.9,
    reviewsCount: 620,
    category: "16 - 17",
    tags: ["ALL IPHONES", "16 - 17"],
    material: "Grade 5 Titanium",
    description:
      "Camera Control button, A18 Pro chip, and longest battery life in the 16 lineup.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "256GB", price: 1049 },
      { label: "512GB", price: 1249 },
      { label: "1TB", price: 1449 },
    ],
    colors: [
      { name: "Desert Titanium", hex: "#C5A888" },
      { name: "Natural Titanium", hex: "#8E8E93" },
    ],
    image: IMG_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    price: 899,
    rating: 4.9,
    reviewsCount: 510,
    category: "16 - 17",
    tags: ["ALL IPHONES", "16 - 17"],
    material: "Grade 5 Titanium",
    description:
      "6.3-inch ProMotion display with A18 Pro chip and 4K 120fps slow-motion video.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 899 },
      { label: "256GB", price: 999 },
      { label: "512GB", price: 1199 },
      { label: "1TB", price: 1399 },
    ],
    colors: [
      { name: "Black Titanium", hex: "#1C1C1E" },
      { name: "White Titanium", hex: "#E5E5EA" },
    ],
    image: IMG_HERO_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-16-plus",
    name: "iPhone 16 Plus",
    price: 799,
    rating: 4.7,
    reviewsCount: 240,
    category: "16 - 17",
    tags: ["ALL IPHONES", "16 - 17"],
    material: "Aluminum & Glass",
    description:
      "Expansive 6.7-inch display with A18 chip and vertical dual-camera alignment for spatial photos.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 799 },
      { label: "256GB", price: 899 },
      { label: "512GB", price: 1049 },
    ],
    colors: [
      { name: "Ultramarine", hex: "#4F6DF5" },
      { name: "Pink", hex: "#F2A2B8" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-16",
    name: "iPhone 16",
    price: 699,
    rating: 4.8,
    reviewsCount: 412,
    category: "16 - 17",
    tags: ["ALL IPHONES", "16 - 17"],
    material: "Aluminum & Glass",
    description:
      "Powered by A18 with Apple Intelligence support, Action button, and Camera Control.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 699 },
      { label: "256GB", price: 799 },
      { label: "512GB", price: 949 },
    ],
    colors: [
      { name: "Teal", hex: "#5FA8A0" },
      { name: "Black", hex: "#1C1C1E" },
    ],
    image: IMG_AIR,
    gallery: STD_GALLERY,
  },

  // ==================== 12 - 15 SERIES ====================
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    price: 899,
    rating: 4.9,
    reviewsCount: 730,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Brushed Titanium",
    description:
      "First titanium iPhone with A17 Pro, USB-C 10Gb/s transfer speeds, and 5x telephoto camera.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "256GB", price: 899 },
      { label: "512GB", price: 1049 },
      { label: "1TB", price: 1199 },
    ],
    colors: [
      { name: "Natural Titanium", hex: "#8E8E93" },
      { name: "Blue Titanium", hex: "#39485E" },
    ],
    image: IMG_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    price: 749,
    rating: 4.8,
    reviewsCount: 540,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Brushed Titanium",
    description:
      "Lightweight titanium enclosure with customizable Action button and A17 Pro gaming performance.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 749 },
      { label: "256GB", price: 849 },
      { label: "512GB", price: 999 },
      { label: "1TB", price: 1149 },
    ],
    colors: [
      { name: "Black Titanium", hex: "#1C1C1E" },
      { name: "White Titanium", hex: "#E5E5EA" },
    ],
    image: IMG_HERO_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    price: 629,
    rating: 4.8,
    reviewsCount: 615,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Matte Back Glass",
    description:
      "Dynamic Island, 48MP main camera with 2x telephoto crop, and USB-C connectivity.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 629 },
      { label: "256GB", price: 729 },
      { label: "512GB", price: 879 },
    ],
    colors: [
      { name: "Blue", hex: "#DCE5ED" },
      { name: "Black", hex: "#1C1C1E" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-14-pro-max",
    name: "iPhone 14 Pro Max",
    price: 699,
    rating: 4.8,
    reviewsCount: 810,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Surgical Steel",
    description:
      "Always-On ProMotion display with Dynamic Island, 48MP ProRAW sensor, and A16 Bionic.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 699 },
      { label: "256GB", price: 799 },
      { label: "512GB", price: 949 },
      { label: "1TB", price: 1049 },
    ],
    colors: [
      { name: "Deep Purple", hex: "#594F63" },
      { name: "Space Black", hex: "#1C1C1E" },
    ],
    image: IMG_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-14-pro",
    name: "iPhone 14 Pro",
    price: 649,
    rating: 4.8,
    reviewsCount: 590,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Surgical Steel",
    description:
      "6.1-inch Always-On OLED display with A16 Bionic and Crash Detection.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 649 },
      { label: "256GB", price: 749 },
      { label: "512GB", price: 899 },
      { label: "1TB", price: 999 },
    ],
    colors: [
      { name: "Gold", hex: "#E5D3B3" },
      { name: "Silver", hex: "#E5E7EB" },
    ],
    image: IMG_HERO_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-14",
    name: "iPhone 14",
    price: 549,
    rating: 4.7,
    reviewsCount: 480,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Aluminum Frame",
    description:
      "Photonic Engine low-light camera, Action mode stabilization, and A15 Bionic 5-core GPU.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 549 },
      { label: "256GB", price: 649 },
      { label: "512GB", price: 799 },
    ],
    colors: [
      { name: "Midnight", hex: "#1D1E22" },
      { name: "Starlight", hex: "#F5F3EE" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-13-pro-max",
    name: "iPhone 13 Pro Max",
    price: 619,
    rating: 4.9,
    reviewsCount: 920,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Stainless Steel",
    description:
      "120Hz ProMotion OLED, Cinematic mode video, and macro photography with A15 Bionic.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 619 },
      { label: "256GB", price: 689 },
      { label: "512GB", price: 789 },
      { label: "1TB", price: 889 },
    ],
    colors: [
      { name: "Sierra Blue", hex: "#9BB5CE" },
      { name: "Graphite", hex: "#4B4E53" },
    ],
    image: IMG_AIR,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-13-pro",
    name: "iPhone 13 Pro",
    price: 569,
    rating: 4.8,
    reviewsCount: 640,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Stainless Steel",
    description:
      "Compact 6.1-inch ProMotion display with 3x optical zoom and ProRes video.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 569 },
      { label: "256GB", price: 639 },
      { label: "512GB", price: 739 },
      { label: "1TB", price: 839 },
    ],
    colors: [
      { name: "Alpine Green", hex: "#4F6250" },
      { name: "Graphite", hex: "#4B4E53" },
    ],
    image: IMG_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-13",
    name: "iPhone 13",
    price: 479,
    rating: 4.8,
    reviewsCount: 890,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Ceramic Shield",
    description:
      "Diagonal dual-camera system with sensor-shift OIS and bright Super Retina XDR display.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 479 },
      { label: "256GB", price: 549 },
      { label: "512GB", price: 649 },
    ],
    colors: [
      { name: "Pink", hex: "#FADADD" },
      { name: "Midnight", hex: "#1D1E22" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-12-pro-max",
    name: "iPhone 12 Pro Max",
    price: 519,
    rating: 4.7,
    reviewsCount: 520,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Flat-Edge Steel",
    description:
      "6.7-inch OLED display, LiDAR Scanner for Night mode portraits, 5G, and MagSafe.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 519 },
      { label: "256GB", price: 579 },
      { label: "512GB", price: 649 },
    ],
    colors: [
      { name: "Pacific Blue", hex: "#2E4756" },
      { name: "Graphite", hex: "#4B4E53" },
    ],
    image: IMG_HERO_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-12-pro",
    name: "iPhone 12 Pro",
    price: 469,
    rating: 4.7,
    reviewsCount: 470,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Flat-Edge Steel",
    description:
      "Iconic flat-edge stainless steel design with A14 Bionic and Dolby Vision HDR recording.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "128GB", price: 469 },
      { label: "256GB", price: 529 },
      { label: "512GB", price: 599 },
    ],
    colors: [
      { name: "Pacific Blue", hex: "#2E4756" },
      { name: "Gold", hex: "#E5D3B3" },
    ],
    image: IMG_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-12",
    name: "iPhone 12",
    price: 379,
    rating: 4.7,
    reviewsCount: 680,
    category: "12 - 15",
    tags: ["ALL IPHONES", "12 - 15"],
    material: "Aerospace Aluminum",
    description:
      "5G speed, A14 Bionic, and Ceramic Shield front cover with MagSafe wireless charging.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "64GB", price: 379 },
      { label: "128GB", price: 429 },
      { label: "256GB", price: 479 },
    ],
    colors: [
      { name: "Blue", hex: "#1F4E79" },
      { name: "Black", hex: "#1C1C1E" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },

  // ==================== CLASSIC 6s - 11 SERIES ====================
  {
    id: "iphone-11-pro-max",
    name: "iPhone 11 Pro Max",
    price: 399,
    rating: 4.8,
    reviewsCount: 740,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "Textured Matte Glass",
    description:
      "First triple-camera Pro system with Night mode, 6.5-inch Super Retina XDR, and A13 Bionic.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "64GB", price: 399 },
      { label: "256GB", price: 459 },
      { label: "512GB", price: 529 },
    ],
    colors: [
      { name: "Midnight Green", hex: "#4E5851" },
      { name: "Space Gray", hex: "#53565A" },
    ],
    image: IMG_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-11-pro",
    name: "iPhone 11 Pro",
    price: 369,
    rating: 4.8,
    reviewsCount: 580,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "Textured Matte Glass",
    description:
      "5.8-inch OLED pocket flagship with Ultra Wide, Wide, and Telephoto cameras.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "64GB", price: 369 },
      { label: "256GB", price: 429 },
      { label: "512GB", price: 499 },
    ],
    colors: [
      { name: "Midnight Green", hex: "#4E5851" },
      { name: "Silver", hex: "#E5E7EB" },
    ],
    image: IMG_HERO_PRO,
    gallery: PRO_GALLERY,
  },
  {
    id: "iphone-11",
    name: "iPhone 11",
    price: 299,
    rating: 4.7,
    reviewsCount: 950,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "Anodized Aluminum",
    description:
      "6.1-inch Liquid Retina LCD, dual 12MP Ultra Wide + Wide cameras, and A13 Bionic.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "64GB", price: 299 },
      { label: "128GB", price: 349 },
      { label: "256GB", price: 399 },
    ],
    colors: [
      { name: "Purple", hex: "#D1C4E9" },
      { name: "Black", hex: "#1C1C1E" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-xs-max",
    name: "iPhone XS Max",
    price: 319,
    rating: 4.7,
    reviewsCount: 410,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "Stainless Steel",
    description:
      "6.5-inch Super Retina OLED display, Face ID, Dual SIM, and A12 Bionic Neural Engine.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "64GB", price: 319 },
      { label: "256GB", price: 369 },
      { label: "512GB", price: 419 },
    ],
    colors: [
      { name: "Gold", hex: "#E5D3B3" },
      { name: "Space Gray", hex: "#53565A" },
    ],
    image: IMG_AIR,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-xs",
    name: "iPhone XS",
    price: 279,
    rating: 4.6,
    reviewsCount: 340,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "Stainless Steel",
    description:
      "5.8-inch OLED display with Smart HDR dual cameras and IP68 water resistance.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "64GB", price: 279 },
      { label: "256GB", price: 329 },
      { label: "512GB", price: 379 },
    ],
    colors: [
      { name: "Gold", hex: "#E5D3B3" },
      { name: "Silver", hex: "#E5E7EB" },
    ],
    image: IMG_AIR,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-xr",
    name: "iPhone XR",
    price: 249,
    rating: 4.7,
    reviewsCount: 620,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "7000 Series Aluminum",
    description:
      "6.1-inch Liquid Retina display, Portrait mode, Face ID, and A12 Bionic.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "64GB", price: 249 },
      { label: "128GB", price: 289 },
      { label: "256GB", price: 329 },
    ],
    colors: [
      { name: "Coral", hex: "#FF6F61" },
      { name: "Blue", hex: "#3B82F6" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-x",
    name: "iPhone X",
    price: 269,
    rating: 4.8,
    reviewsCount: 780,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "Surgical Steel",
    description:
      "The 10th-anniversary all-screen OLED pioneer that introduced Face ID and gesture navigation.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "64GB", price: 269 },
      { label: "256GB", price: 319 },
    ],
    colors: [
      { name: "Silver", hex: "#E5E7EB" },
      { name: "Space Gray", hex: "#53565A" },
    ],
    image: IMG_PRO,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-8-plus",
    name: "iPhone 8 Plus",
    price: 239,
    rating: 4.7,
    reviewsCount: 450,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "Glass & Aluminum",
    description:
      "5.5-inch Retina HD display with Touch ID, wireless charging, and Portrait Lighting dual cameras.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "64GB", price: 239 },
      { label: "128GB", price: 269 },
      { label: "256GB", price: 299 },
    ],
    colors: [
      { name: "Gold", hex: "#E5D3B3" },
      { name: "Space Gray", hex: "#53565A" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-8",
    name: "iPhone 8",
    price: 199,
    rating: 4.6,
    reviewsCount: 390,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "Glass & Aluminum",
    description:
      "Classic 4.7-inch True Tone Retina HD display with A11 Bionic and Qi wireless charging.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "64GB", price: 199 },
      { label: "128GB", price: 229 },
      { label: "256GB", price: 259 },
    ],
    colors: [
      { name: "Silver", hex: "#E5E7EB" },
      { name: "Space Gray", hex: "#53565A" },
    ],
    image: IMG_AIR,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-7-plus",
    name: "iPhone 7 Plus",
    price: 199,
    rating: 4.6,
    reviewsCount: 410,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "Matte Aluminum",
    description:
      "5.5-inch Retina HD, dual 12MP Wide & Telephoto cameras, stereo speakers, and IP67 rating.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "32GB", price: 199 },
      { label: "128GB", price: 239 },
      { label: "256GB", price: 269 },
    ],
    colors: [
      { name: "Jet Black", hex: "#111111" },
      { name: "Rose Gold", hex: "#E4C2B3" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-7",
    name: "iPhone 7",
    price: 169,
    rating: 4.6,
    reviewsCount: 360,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "Matte Aluminum",
    description:
      "4.7-inch P3 wide-color Retina display, solid-state Touch ID Home button, and A10 Fusion.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "32GB", price: 169 },
      { label: "128GB", price: 199 },
      { label: "256GB", price: 229 },
    ],
    colors: [
      { name: "Matte Black", hex: "#1F2022" },
      { name: "Gold", hex: "#E5D3B3" },
    ],
    image: IMG_AIR,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-6s-plus",
    name: "iPhone 6s Plus",
    price: 179,
    rating: 4.5,
    reviewsCount: 290,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "7000 Aluminum",
    description:
      "5.5-inch 3D Touch Retina HD display, 12MP Live Photos with OIS, and A9 chip.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "32GB", price: 179 },
      { label: "64GB", price: 209 },
      { label: "128GB", price: 239 },
    ],
    colors: [
      { name: "Rose Gold", hex: "#E4C2B3" },
      { name: "Space Gray", hex: "#53565A" },
    ],
    image: IMG_17,
    gallery: STD_GALLERY,
  },
  {
    id: "iphone-6s",
    name: "iPhone 6s",
    price: 149,
    rating: 4.6,
    reviewsCount: 340,
    category: "6s - 11",
    tags: ["ALL IPHONES", "6s - 11"],
    material: "7000 Aluminum",
    description:
      "4.7-inch 3D Touch display, 3.5mm headphone jack, 4K video recording, and Touch ID.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "32GB", price: 149 },
      { label: "64GB", price: 179 },
      { label: "128GB", price: 199 },
    ],
    colors: [
      { name: "Rose Gold", hex: "#E4C2B3" },
      { name: "Silver", hex: "#E5E7EB" },
      { name: "Space Gray", hex: "#53565A" },
    ],
    image: IMG_AIR,
    gallery: STD_GALLERY,
  },

  // ==================== MAC, IPAD & AUDIO ====================
  {
    id: "airpods-max",
    name: "AirPods Max",
    price: 549,
    rating: 4.9,
    reviewsCount: 328,
    category: "MAC & AUDIO",
    tags: ["MAC & AUDIO"],
    material: "Anodized Aluminum",
    description:
      "Over-ear studio headphones with pro-level Active Noise Cancellation and lossless USB-C audio.",
    optionLabel: "Select Edition",
    storageOptions: [
      { label: "USB-C", price: 549 },
      { label: "Care+", price: 608 },
    ],
    colors: [
      { name: "Midnight", hex: "#1D1E22", image: "/images/apple/airpods-max-midnight-1.jpg" },
      { name: "Blue", hex: "#6B8BA4", image: "/images/apple/airpods-max-blue-1.jpg" },
      { name: "Orange", hex: "#E07A5F", image: "/images/apple/airpods-max-orange-1.jpg" },
      { name: "Purple", hex: "#8B7FA8", image: "/images/apple/airpods-max-purple-1.jpg" },
    ],
    image: "/images/apple/airpods-max-midnight-1.jpg",
    gallery: [
      "/images/apple/airpods-max-midnight-1.jpg",
      "/images/apple/airpods-max-midnight-2.jpg",
      "/images/apple/airpods-max-midnight-3.jpg",
      "/images/apple/airpods-max-midnight-4.jpg",
    ],
  },
  {
    id: "macbook-pro",
    name: "MacBook Pro",
    price: 1599,
    rating: 4.9,
    reviewsCount: 284,
    category: "MAC & AUDIO",
    tags: ["MAC & AUDIO"],
    material: "M4 Pro Silicon",
    description:
      "Liquid Retina XDR display, up to 24 hours battery life, and Thunderbolt 5 connectivity.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "512GB", price: 1599 },
      { label: "1TB", price: 1799 },
      { label: "2TB", price: 2199 },
    ],
    colors: [
      { name: "Space Black", hex: "#1D1D1F" },
      { name: "Silver", hex: "#D1D5DB" },
    ],
    image: "/images/apple/macbook-pro.jpg",
    gallery: ["/images/apple/macbook-pro.jpg"],
  },
  {
    id: "apple-watch",
    name: "Apple Watch S10",
    price: 399,
    rating: 4.8,
    reviewsCount: 246,
    category: "MAC & AUDIO",
    tags: ["MAC & AUDIO"],
    material: "Polished Titanium",
    description:
      "Thinnest Apple Watch with wide-angle OLED display and fast charging.",
    optionLabel: "Select Case",
    storageOptions: [
      { label: "42mm GPS", price: 399 },
      { label: "46mm GPS", price: 429 },
      { label: "46mm Cell", price: 529 },
    ],
    colors: [
      { name: "Jet Black", hex: "#111111" },
      { name: "Rose Gold", hex: "#D9B4A3" },
    ],
    image: "/images/apple/apple-watch.jpg",
    gallery: ["/images/apple/apple-watch.jpg"],
  },
  {
    id: "ipad-pro",
    name: "iPad Pro & Pencil",
    price: 999,
    rating: 4.9,
    reviewsCount: 174,
    category: "MAC & AUDIO",
    tags: ["MAC & AUDIO"],
    material: "Tandem OLED",
    description:
      "Ultra Retina XDR display, M4 performance, and Apple Pencil Pro precision.",
    optionLabel: "Select Storage",
    storageOptions: [
      { label: "256GB", price: 999 },
      { label: "512GB", price: 1199 },
      { label: "1TB", price: 1599 },
    ],
    colors: [
      { name: "Space Black", hex: "#1D1D1F" },
      { name: "Silver", hex: "#D1D5DB" },
    ],
    image: "/images/apple/ipad-pro.jpg",
    gallery: ["/images/apple/ipad-pro.jpg"],
  },
];
