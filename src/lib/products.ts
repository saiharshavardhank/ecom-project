export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  features: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    price: 299.99,
    description:
      "Experience crystal-clear audio with our flagship wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort.",
    image: "/assets/images/headphones.webp",
    category: "Audio",
    rating: 4.8,
    reviews: 1247,
    features: [
      "Active Noise Cancellation",
      "30h Battery",
      "Premium Sound",
      "Wireless",
    ],
  },
  {
    id: "2",
    name: "Smart Watch Pro",
    price: 399.99,
    description:
      "Stay connected and healthy with our advanced smartwatch. Track your fitness, receive notifications, and monitor your health 24/7.",
    image: "/assets/images/smartwatch.webp",
    category: "Wearables",
    rating: 4.6,
    reviews: 892,
    features: ["Heart Rate Monitor", "GPS Tracking", "Water Resistant", "5-Day Battery"],
  },
  {
    id: "3",
    name: "Ultra HD Camera",
    price: 1299.99,
    description:
      "Capture life's moments in stunning detail with our professional-grade camera. 45MP sensor, 8K video, and lightning-fast autofocus.",
    image: "/assets/images/camera.webp",
    category: "Photography",
    rating: 4.9,
    reviews: 564,
    features: ["45MP Sensor", "8K Video", "Pro Autofocus", "Weather Sealed"],
  },
  {
    id: "4",
    name: "Designer Sneakers",
    price: 159.99,
    description:
      "Walk in style with our limited edition designer sneakers. Premium materials, contemporary design, and all-day comfort.",
    image: "/assets/images/sneakers.webp",
    category: "Fashion",
    rating: 4.7,
    reviews: 2103,
    features: ["Premium Leather", "Cushioned Sole", "Limited Edition", "Sustainable"],
  },
  {
    id: "5",
    name: "Luxury Backpack",
    price: 199.99,
    description:
      "Travel in elegance with our premium leather backpack. Laptop compartment, waterproof design, and timeless style.",
    image: "/assets/images/backpack.webp",
    category: "Accessories",
    rating: 4.8,
    reviews: 743,
    features: ["Genuine Leather", "Laptop Sleeve", "Waterproof", "Lifetime Warranty"],
  },
  {
    id: "6",
    name: "Mechanical Keyboard",
    price: 179.99,
    description:
      "Elevate your typing experience with our premium mechanical keyboard. RGB lighting, hot-swappable switches, and aerospace-grade aluminum.",
    image: "/assets/images/keyboard.webp",
    category: "Tech",
    rating: 4.9,
    reviews: 1567,
    features: ["RGB Backlit", "Hot-Swappable", "Aluminum Body", "Wireless"],
  },
  {
    id: "7",
    name: "Premium Sunglasses",
    price: 249.99,
    description:
      "Protect your eyes in style with our designer sunglasses. Polarized lenses, titanium frame, and UV400 protection.",
    image: "/assets/images/sunglasses.webp",
    category: "Fashion",
    rating: 4.7,
    reviews: 892,
    features: ["Polarized", "UV400", "Titanium Frame", "Designer"],
  },
  {
    id: "8",
    name: "Wireless Earbuds",
    price: 149.99,
    description:
      "True wireless freedom with premium sound quality. Active noise cancellation, 24-hour battery, and water resistance.",
    image: "/assets/images/earbuds.webp",
    category: "Audio",
    rating: 4.6,
    reviews: 3421,
    features: ["ANC", "24h Battery", "Water Resistant", "Touch Controls"],
  },
];
