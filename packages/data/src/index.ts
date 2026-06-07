export * from "./types";
import { classes } from "./classes";
import { trainers } from "./trainers";
import { plans } from "./plans";
import { products } from "./products";
import { testimonials, facilities, stats } from "./extras";
import type { CatalogData } from "./types";

export { classes, trainers, plans, products, testimonials, facilities, stats };

export const catalog: CatalogData = {
  classes,
  trainers,
  plans,
  products,
  testimonials,
  facilities,
  stats,
};

export function getTrainer(id: string) {
  return trainers.find((t) => t.id === id);
}

export function getClass(id: string) {
  return classes.find((c) => c.id === id);
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}
