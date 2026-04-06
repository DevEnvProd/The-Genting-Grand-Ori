import { Article, Destination, Hotel } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'genting',
    name: 'Genting Highlands',
    slug: 'genting',
    tagline: "Asia's Legendary Casino Resort",
    description: "Perched 6,000 feet above sea level, Resorts World Genting is Malaysia's premier integrated resort, offering world-class gaming, luxury hotels, and high-altitude entertainment.",
    image: 'https://picsum.photos/seed/genting/1920/1080',
    highlights: ['SkyCasino', 'Genting Grand Hotel', 'The Peak Fine Dining', 'Helicopter Transfers']
  },
  {
    id: 'macau',
    name: 'Macau',
    slug: 'macau',
    tagline: 'The Monte Carlo of the East',
    description: 'Where East meets West in a dazzling display of neon and luxury. Macau remains the global capital of high-stakes gaming with its iconic Cotai Strip.',
    image: 'https://picsum.photos/seed/macau/1920/1080',
    highlights: ['The Venetian Macao', 'City of Dreams', 'Wynn Palace', 'MGM Cotai']
  },
  {
    id: 'singapore',
    name: 'Singapore',
    slug: 'singapore',
    tagline: "The Lion City's Golden Tables",
    description: 'Home to the most iconic skyline in the world, Singapore offers a sophisticated gaming experience at Marina Bay Sands and Resorts World Sentosa.',
    image: 'https://picsum.photos/seed/singapore/1920/1080',
    highlights: ['Marina Bay Sands', 'Resorts World Sentosa', 'Michelin Dining', 'Private Salons']
  },
  {
    id: 'monaco',
    name: 'Monaco',
    slug: 'monaco',
    tagline: 'European Elegance',
    description: 'The historic Casino de Monte-Carlo is the epitome of European luxury, where tradition and high-stakes play meet on the Mediterranean coast.',
    image: 'https://picsum.photos/seed/monaco/1920/1080',
    highlights: ['Casino de Monte-Carlo', 'Hotel de Paris', 'Yacht Parties', 'F1 Grand Prix']
  }
];

export const HOTELS: Hotel[] = [
  {
    id: 'genting-grand',
    name: 'Genting Grand Hotel',
    slug: 'genting-grand',
    location: 'Genting Highlands, Malaysia',
    rating: 5,
    description: "The crown jewel of Resorts World Genting, offering unparalleled luxury and exclusive VIP services for the most discerning guests.",
    image: 'https://picsum.photos/seed/gentinggrand/1200/800',
    features: ['Private Butler Service', 'VIP Check-in', 'Direct Casino Access', 'Sky Villa Suites']
  },
  {
    id: 'mbs',
    name: 'Marina Bay Sands',
    slug: 'marina-bay-sands',
    location: 'Singapore',
    rating: 5,
    description: "An architectural marvel and a global icon, featuring the world's largest infinity pool and ultra-luxury suites.",
    image: 'https://picsum.photos/seed/mbs/1200/800',
    features: ['Infinity Pool', 'Celebrity Chef Restaurants', 'The Shoppes', 'Paiza VIP Club']
  },
  {
    id: 'venetian-macao',
    name: 'The Venetian Macao',
    slug: 'venetian-macao',
    location: 'Macau',
    rating: 5,
    description: "Experience the romance of Venice in the heart of Macau, with expansive suites and one of the world's largest gaming floors.",
    image: 'https://picsum.photos/seed/venetian/1200/800',
    features: ['Gondola Rides', 'Palazzo Suites', 'V-Spa', 'Exclusive Gaming Salons']
  }
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Genting Grand Suite: A Night in Malaysia\'s Most Luxurious Room',
    slug: 'genting-grand-suite-review',
    category: 'Hotel Reviews',
    excerpt: 'We step inside the legendary Sky Villa at Genting Grand to see if it lives up to the hype.',
    content: 'Full editorial content about the Genting Grand Suite...',
    image: 'https://picsum.photos/seed/suite1/800/600',
    date: 'April 12, 2026',
    author: 'James Sterling',
    featured: true
  },
  {
    id: '2',
    title: 'Dining at Genting: Michelin Stars in the Clouds',
    slug: 'dining-at-genting',
    category: 'Fine Dining',
    excerpt: 'From rare vintage wines to celebrity chef tables, discover the culinary heights of Resorts World Genting.',
    content: 'Full editorial content about dining...',
    image: 'https://picsum.photos/seed/dining1/800/600',
    date: 'April 10, 2026',
    author: 'Elena Rossi'
  },
  {
    id: '3',
    title: 'How to Get VIP Status at Casino Resorts',
    slug: 'how-to-get-vip-status',
    category: 'VIP Guides',
    excerpt: 'The secrets to unlocking private salons, helicopter transfers, and personal butler services.',
    content: 'Full editorial content about VIP status...',
    image: 'https://picsum.photos/seed/vip1/800/600',
    date: 'April 08, 2026',
    author: 'Marcus Vane'
  },
  {
    id: '4',
    title: 'Platinum Casino\'s VIP Program: A Complete Guide',
    slug: 'platinum-casino-vip-guide',
    category: 'Sponsored',
    excerpt: 'Discover why Platinum Casino is the preferred choice for high rollers worldwide.',
    content: 'Full editorial content about Platinum Casino...',
    image: 'https://picsum.photos/seed/platinum/800/600',
    date: 'April 05, 2026',
    author: 'Editorial Team'
  }
];
