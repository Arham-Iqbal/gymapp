// Offline-safe API client. Tries the network, falls back to the bundled
// @iron/data catalog so the standalone APK is a complete app (playbook §4).
import { API_BASE, HAS_API } from "./config";
import { catalog } from "@iron/data";
import type {
  GymClass,
  Trainer,
  MembershipPlan,
  Product,
  Testimonial,
  Facility,
  Stat,
} from "@iron/data";

async function tryFetch<T>(path: string, fallback: T): Promise<T> {
  if (!HAS_API) return fallback;
  try {
    const res = await fetch(`${API_BASE}${path}`, { headers: { Accept: "application/json" } });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export const api = {
  classes: () => tryFetch<GymClass[]>("/classes", catalog.classes),
  trainers: () => tryFetch<Trainer[]>("/trainers", catalog.trainers),
  plans: () => tryFetch<MembershipPlan[]>("/plans", catalog.plans),
  products: () => tryFetch<Product[]>("/products", catalog.products),
  testimonials: () => tryFetch<Testimonial[]>("/testimonials", catalog.testimonials),
  facilities: () => tryFetch<Facility[]>("/facilities", catalog.facilities),
  stats: () => tryFetch<Stat[]>("/stats", catalog.stats),
};

// ── Admin (live writes, web-only — playbook §4, §20) ────────────────────
export interface AdminStats {
  members: number;
  activeToday: number;
  classesToday: number;
  revenueMonth: number;
  bookingsWeek: number;
  retention: number;
  newSignups: number;
  occupancy: number;
}

export interface AppSettings {
  bookingsOpen: boolean;
  shopOpen: boolean;
  maintenanceMode: boolean;
  announcement: string;
  announcementActive: boolean;
  featuredPlanId: string;
  joinDiscountPct: number;
}

async function adminFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", Accept: "application/json", ...(init?.headers ?? {}) },
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (await res.json()) as T;
}

export const adminApi = {
  stats: () => adminFetch<AdminStats>("/admin/stats"),
  settings: () => adminFetch<AppSettings>("/admin/settings"),
  updateSettings: (patch: Partial<AppSettings>) =>
    adminFetch<AppSettings>("/admin/settings", { method: "PATCH", body: JSON.stringify(patch) }),
  members: () => adminFetch<AdminMember[]>("/admin/members"),
  bookings: () => adminFetch<AdminBooking[]>("/admin/bookings"),
  revenueSeries: () => adminFetch<{ label: string; value: number }[]>("/admin/revenue-series"),
};

export interface AdminMember {
  id: string;
  name: string;
  email: string;
  plan: string;
  status: "active" | "frozen" | "trial";
  joined: string;
  lastVisit: string;
  avatar: string;
}

export interface AdminBooking {
  id: string;
  member: string;
  className: string;
  trainer: string;
  time: string;
  status: "confirmed" | "waitlist" | "cancelled";
}

// Settings the public app reads (booking open, announcement, maintenance).
export const publicSettings = () => tryFetch<AppSettings | null>("/settings", null);
