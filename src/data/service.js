// src/data/services.js
export const services = [
  {
    id: 1,
    name: "Netflix",
    category: "Streaming",
    monthlyUSD: 7.99,
    yearlyUSD: 95.88, // approximate (12 * monthly, no big discount)
    monthlyETB: "≈ 1,240 ETB",
    description: "Movies, series, originals – with ads on cheapest plan",
    color: "red-600",
    icon: "🎥", // placeholder; we can swap for react-icons later
  },
  {
    id: 2,
    name: "Spotify Premium",
    category: "Music",
    monthlyUSD: 3.29,
    yearlyUSD: 39.48,
    monthlyETB: "≈ 510 ETB",
    description: "Ad-free music & podcasts (great price in Ethiopia!)",
    color: "green-600",
    icon: "🎵",
  },
  {
    id: 3,
    name: "YouTube Premium",
    category: "Streaming",
    monthlyUSD: 13.99,
    yearlyUSD: 167.88,
    monthlyETB: "≈ 2,170 ETB",
    description: "Ad-free videos, background play, YouTube Music",
    color: "red-500",
    icon: "▶️",
  },
  {
    id: 4,
    name: "Disney+",
    category: "Streaming",
    monthlyUSD: 10.99,
    yearlyUSD: 131.88,
    monthlyETB: "≈ 1,700 ETB",
    description: "Disney, Marvel, Star Wars, Pixar – ads on basic",
    color: "blue-600",
    icon: "🪄",
  },
  {
    id: 5,
    name: "Apple TV+",
    category: "Streaming",
    monthlyUSD: 12.99,
    yearlyUSD: 99, // annual plan discount
    monthlyETB: "≈ 2,015 ETB",
    description: "Original series & movies, ad-free",
    color: "gray-900",
    icon: "🍎",
  },
  {
    id: 6,
    name: "Amazon Prime Video",
    category: "Streaming",
    monthlyUSD: 8.99,
    yearlyUSD: 107.88, // standalone approx
    monthlyETB: "≈ 1,395 ETB",
    description: "Included with Prime or standalone, movies & series",
    color: "blue-800",
    icon: "📦",
  },
];