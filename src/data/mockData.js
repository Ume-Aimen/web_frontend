// ============================================================
// FILE: src/data/mockData.js
// PURPOSE: All initial mock data (no backend yet)
// ============================================================

export const TOURS = [
  {
    id: 1,
    title: "Bali Sacred Temples & Rice Terraces",
    location: "Bali, Indonesia",
    duration: "8 Days",
    group: "12",
    price: 1299,
    rating: 4.9,
    reviews: 284,
    category: "Cultural",
    status: "Active",
    dates: ["2025-03-10", "2025-04-05", "2025-05-12"],
    description: "Immerse yourself in the spiritual heart of Bali. Visit ancient temples, trek through emerald rice terraces, and experience authentic Balinese ceremonies.",
    highlights: [
      { icon: "🛕", text: "4 Sacred Temple Visits" },
      { icon: "🌿", text: "Tegallalang Rice Terraces" },
      { icon: "🎭", text: "Traditional Kecak Dance" },
      { icon: "🍛", text: "Cooking Class Included" },
    ],
    color1: "#1e5f3f", color2: "#2d8a5e", emoji: "🌿",
  },
  {
    id: 2,
    title: "Swiss Alps Adventure Tour",
    location: "Switzerland",
    duration: "6 Days",
    group: "8",
    price: 2199,
    rating: 4.8,
    reviews: 196,
    category: "Adventure",
    status: "Active",
    dates: ["2025-03-20", "2025-04-18", "2025-06-01"],
    description: "Conquer the majestic Swiss Alps with guided hikes, scenic train rides, and breathtaking mountain vistas.",
    highlights: [
      { icon: "⛷️", text: "Ski in Zermatt" },
      { icon: "🚂", text: "Glacier Express Train" },
      { icon: "🏔️", text: "Matterhorn Views" },
    ],
    color1: "#1e3a5f", color2: "#2d5a8e", emoji: "⛰️",
  },
  {
    id: 3,
    title: "Morocco Desert & Medina Magic",
    location: "Morocco",
    duration: "10 Days",
    group: "14",
    price: 1599,
    rating: 4.7,
    reviews: 311,
    category: "Cultural",
    status: "Active",
    dates: ["2025-04-02", "2025-05-08"],
    description: "Journey through ancient medinas, ride camels across the Sahara, and discover the vibrant colors of Morocco.",
    highlights: [
      { icon: "🐪", text: "Sahara Camel Trek" },
      { icon: "🏕️", text: "Desert Camp Overnight" },
    ],
    color1: "#5f3a1e", color2: "#8e5a2d", emoji: "🕌",
  },
  {
    id: 4,
    title: "Japan Cherry Blossom Season",
    location: "Japan",
    duration: "12 Days",
    group: "10",
    price: 3299,
    rating: 5.0,
    reviews: 422,
    category: "Cultural",
    status: "Full",
    dates: ["2025-03-28", "2025-04-03"],
    description: "Witness the breathtaking beauty of Japan's sakura season across Tokyo, Kyoto, and beyond.",
    highlights: [
      { icon: "🌸", text: "Cherry Blossom Viewing" },
      { icon: "⛩️", text: "Fushimi Inari Shrine" },
    ],
    color1: "#5f1e3a", color2: "#8e2d5a", emoji: "🌸",
  },
  {
    id: 5,
    title: "Patagonia End of the World Trek",
    location: "Chile & Argentina",
    duration: "14 Days",
    group: "6",
    price: 2899,
    rating: 4.9,
    reviews: 167,
    category: "Adventure",
    status: "Active",
    dates: ["2025-04-15", "2025-10-05"],
    description: "Trek through the raw wilderness of Patagonia and encounter glaciers, condors, and the iconic Torres del Paine.",
    highlights: [
      { icon: "🏔️", text: "Torres del Paine Hike" },
      { icon: "🧊", text: "Perito Moreno Glacier" },
    ],
    color1: "#1a3a1e", color2: "#2d5a30", emoji: "🦅",
  },
  {
    id: 6,
    title: "Greek Islands Sailing Odyssey",
    location: "Greece",
    duration: "9 Days",
    group: "16",
    price: 1899,
    rating: 4.8,
    reviews: 258,
    category: "Beach",
    status: "Active",
    dates: ["2025-05-10", "2025-06-15", "2025-07-20"],
    description: "Sail the turquoise Aegean Sea from island to island — Santorini, Mykonos, Crete, and hidden coves.",
    highlights: [
      { icon: "⛵", text: "Private Sailing Yacht" },
      { icon: "🏛️", text: "Athens Acropolis" },
    ],
    color1: "#1e3a5f", color2: "#1e6090", emoji: "⛵",
  },
];

export const USERS = [
  { id: 1, name: "Sarah Johnson", email: "sarah@email.com", password: "pass123", role: "customer", joinDate: "2024-01-15", bookings: 3 },
  { id: 2, name: "Admin User", email: "admin@wanderlux.com", password: "admin123", role: "admin", joinDate: "2023-06-01", bookings: 0 },
  { id: 3, name: "Mike Chen", email: "mike@email.com", password: "pass123", role: "customer", joinDate: "2024-02-20", bookings: 1 },
];

export const BOOKINGS = [
  { id: 1, tourId: 1, userId: 1, userName: "Sarah Johnson", date: "2025-04-05", guests: 2, total: 2598, status: "Confirmed", bookedOn: "2024-12-10" },
  { id: 2, tourId: 4, userId: 3, userName: "Mike Chen", date: "2025-03-28", guests: 1, total: 3299, status: "Confirmed", bookedOn: "2024-11-22" },
];

export const DESTINATIONS = [
  { name: "Bali", tours: 12, color1: "#1e5f3f", color2: "#0d3d27", emoji: "🌴" },
  { name: "Japan", tours: 15, color1: "#5f1e3a", color2: "#3d0d22", emoji: "⛩️" },
  { name: "Switzerland", tours: 8, color1: "#1e3a5f", color2: "#0d2240", emoji: "🏔️" },
  { name: "Morocco", tours: 9, color1: "#5f3a1e", color2: "#3d220d", emoji: "🕌" },
  { name: "Patagonia", tours: 5, color1: "#1a3a1e", color2: "#0d2210", emoji: "🦅" },
];
