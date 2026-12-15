export type Product = { id: string; name: string; category: string; price: number; emoji: string; bg: string; description: string };

export const categories = ["Fashion", "Tech", "Home"];

export const products: Product[] = [
  { id: "aero-runner", name: "Aero Runner Sneakers", category: "Fashion", price: 89, emoji: "👟", bg: "bg-sky-100", description: "Lightweight everyday sneakers with a breathable knit upper and responsive cushioning." },
  { id: "trail-daypack", name: "Trail Daypack 20L", category: "Fashion", price: 64, emoji: "🎒", bg: "bg-amber-100", description: "Water-resistant 20L backpack with padded straps, laptop sleeve and hidden pocket." },
  { id: "solar-shades", name: "Solar Shades", category: "Fashion", price: 45, emoji: "🕶️", bg: "bg-rose-100", description: "Polarized UV400 sunglasses in a durable, featherweight frame." },
  { id: "pulse-headphones", name: "Pulse Wireless Headphones", category: "Tech", price: 129, emoji: "🎧", bg: "bg-violet-100", description: "Active noise cancelling, 40-hour battery life and multipoint Bluetooth." },
  { id: "tempo-watch", name: "Tempo Smart Watch", category: "Tech", price: 199, emoji: "⌚", bg: "bg-emerald-100", description: "Fitness tracking, sleep insights and a bright always-on display." },
  { id: "lumen-lamp", name: "Lumen Desk Lamp", category: "Home", price: 39, emoji: "💡", bg: "bg-yellow-100", description: "Dimmable LED lamp with adjustable colour temperature and USB charging port." },
  { id: "brew-mug", name: "Brew Ceramic Mug", category: "Home", price: 18, emoji: "☕", bg: "bg-orange-100", description: "Hand-glazed 350ml stoneware mug that keeps your coffee warmer for longer." },
  { id: "terra-bottle", name: "Terra Water Bottle", category: "Home", price: 27, emoji: "🥤", bg: "bg-cyan-100", description: "Insulated stainless steel bottle. Cold for 24 hours, hot for 12." },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
