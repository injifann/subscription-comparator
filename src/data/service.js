// src/data/services.js
export const services = [
  {
    id: 'netflix',
    name: 'Netflix',
    icon: '🎬',
    color: 'red-600',          // or indigo-600, etc.
    category: 'Video',
    description: 'Movies, series, originals — huge library',
    monthlyUSD: 17.99,         // using Standard plan as default
    yearlyUSD: null,           // Netflix mostly monthly; null = no discount
    monthlyETB: (17.99 * 155).toFixed(0),
  },
  {
    id: 'spotify',
    name: 'Spotify',
    icon: '🎵',
    color: 'green-600',
    category: 'Music',
    description: 'Ad-free music, podcasts, playlists',
    monthlyUSD: 12.99,
    yearlyUSD: null,
    monthlyETB: (12.99 * 155).toFixed(0),
  },
  {
    id: 'disney',
    name: 'Disney+',
    icon: '🪄',
    color: 'blue-600',
    category: 'Video',
    description: 'Disney, Marvel, Star Wars, Pixar',
    monthlyUSD: 19.00,         // ad-free
    yearlyUSD: 190.00,         // annual discount
    monthlyETB: (19 * 155).toFixed(0),
  },
  {
    id: 'youtube-premium',
    name: 'YouTube Premium',
    icon: '▶️',
    color: 'red-500',
    category: 'Video + Music',
    description: 'Ad-free videos + YouTube Music',
    monthlyUSD: 13.99,
    yearlyUSD: 139.99,         // good annual savings
    monthlyETB: (13.99 * 155).toFixed(0),
  },
  {
    id: 'prime-video',
    name: 'Prime Video',
    icon: '📦',
    color: 'blue-800',
    category: 'Video',
    description: 'Included with Amazon Prime',
    monthlyUSD: 8.99, // standalone
    yearlyUSD: null,
    monthlyETB: (8.99 * 155).toFixed(0),
  },
];