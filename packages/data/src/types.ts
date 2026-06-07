// Shared domain types for IRON & ASH. Single source of truth for app + API.

export type ClassIntensity = "Recovery" | "Moderate" | "High" | "Elite";

export interface GymClass {
  id: string;
  title: string;
  category: string; // e.g. "Strength", "Conditioning", "Mind & Body", "Combat"
  description: string;
  trainerId: string;
  durationMin: number;
  intensity: ClassIntensity;
  caloriesBurn: number; // estimated
  capacity: number;
  image: string;
  schedule: ClassSlot[];
  equipment: string[];
  tags: string[];
}

export interface ClassSlot {
  id: string;
  day: string; // "Mon" | "Tue" ...
  time: string; // "06:00"
  studio: string;
  spotsLeft: number;
}

export interface Trainer {
  id: string;
  name: string;
  title: string; // "Head of Strength" etc.
  bio: string;
  avatar: string;
  cover: string;
  specialties: string[];
  rating: number; // 0-5
  sessions: number; // sessions coached
  yearsExperience: number;
  certifications: string[];
  instagram: string;
  featured: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string; // "Essential", "Performance", "Black Label"
  tagline: string;
  priceMonthly: number;
  priceYearly: number;
  perks: string[];
  highlight: boolean;
  accent: string; // hex accent for the card
  badge?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string; // "Supplements", "Apparel", "Gear", "Recovery"
  description: string;
  price: number;
  compareAt?: number;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  tags: string[];
  bestseller?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  result: string; // "-18kg in 6 months"
  rating: number;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string; // expo vector icon name (Ionicons)
}

export interface Stat {
  label: string;
  value: string;
}

export interface CatalogData {
  classes: GymClass[];
  trainers: Trainer[];
  plans: MembershipPlan[];
  products: Product[];
  testimonials: Testimonial[];
  facilities: Facility[];
  stats: Stat[];
}
