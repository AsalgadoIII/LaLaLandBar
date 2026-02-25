export const IMAGE_PROMPTS = [
  {
    id: 'gallery_1',
    title: 'The Umbrella Canopy',
    url: 'https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'gallery_2',
    title: 'Golden Geisha Bar',
    url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'gallery_3',
    title: 'Bamboo Room',
    url: 'https://images.unsplash.com/photo-1560624052-449f5ddf0c31?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'gallery_4',
    title: 'The Dragon Den',
    url: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'gallery_5',
    title: 'The Velvet Lounge',
    url: 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'gallery_6',
    title: 'The Jade Bar',
    url: 'https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&q=80&w=1200'
  }
];

export const DRINK_PROMPTS = [
  {
    id: 'drink_1',
    name: "Singapore Sling",
    ingredients: "Gin, Cherry brandy, Benedictine, Pineapple juice, Lime juice, Bitters, Grenadine, Club soda",
    garnish: "Orange slice, maraschino cherry",
    url: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'drink_2',
    name: "Asian Pear",
    ingredients: "Chinese baijiu, Maraschino liqueur, Pear liqueur, Pear juice, Lime juice, Agave syrup, Bitters",
    glass: "Frosted glass",
    url: 'https://images.unsplash.com/photo-1574786685810-7b243b81177b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'drink_3',
    name: "Mango Mojito",
    ingredients: "White rum, Mint leaves, Lime wedges, Simple syrup, Mango nectar, Club soda",
    url: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'drink_4',
    name: "Sabai Sabai (Thai Welcome Drink)",
    ingredients: "Sweet Thai basil, Mekhong, Lemon juice, Syrup, Club soda",
    url: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'drink_5',
    name: "Tokyo Rose",
    ingredients: "Sake, Peach schnapps, Orange juice, Cranberry juice",
    url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'drink_6',
    name: "Japanese Plum Old Fashioned",
    ingredients: "Japanese whiskey, Umeshu (plum wine), Bitters",
    garnish: "Orange",
    url: 'https://images.unsplash.com/photo-1595981267035-7b04d84b4f1e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'drink_7',
    name: "Baijiu Berry Sour",
    ingredients: "Baijiu spirit, Lemon juice, Raspberry syrup, Herbal liqueur, Egg white (for a frothy finish)",
    url: 'https://images.unsplash.com/photo-1609345265499-2133bbeb6ce5?auto=format&fit=crop&q=80&w=800'
  }
];

export async function preloadImages() {
  // No longer needed since we are using hardcoded images
}
