export interface Article {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  featured?: boolean;
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface Hotel {
  id: string;
  name: string;
  slug: string;
  location: string;
  rating: number;
  description: string;
  image: string;
  features: string[];
}
