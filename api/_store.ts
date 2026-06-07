// Shared in-memory store + route resolver, used by BOTH the Express mock and
// the Vercel serverless function. Catalog comes from the bundled data (_data.js
// on Vercel, @iron/data on Express via tsx). Settings/members/bookings live here.
import {
  classes,
  trainers,
  plans,
  products,
  testimonials,
  facilities,
  stats,
} from "./_data.js";

export interface AppSettings {
  bookingsOpen: boolean;
  shopOpen: boolean;
  maintenanceMode: boolean;
  announcement: string;
  announcementActive: boolean;
  featuredPlanId: string;
  joinDiscountPct: number;
}

const settings: AppSettings = {
  bookingsOpen: true,
  shopOpen: true,
  maintenanceMode: false,
  announcement: "Now enrolling — limited memberships available this quarter.",
  announcementActive: true,
  featuredPlanId: "plan-performance",
  joinDiscountPct: 15,
};

const avatar = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=120&q=80`;

const members = [
  { id: "m1", name: "James Whitfield", email: "james.w@gmail.com", plan: "Black Label", status: "active", joined: "2021-03-14", lastVisit: "2h ago", avatar: avatar("photo-1500648767791-00dcc994a43e") },
  { id: "m2", name: "Amara Singh", email: "amara.singh@outlook.com", plan: "Black Label", status: "active", joined: "2022-07-02", lastVisit: "1d ago", avatar: avatar("photo-1438761681033-6461ffad8d80") },
  { id: "m3", name: "Diego Moreno", email: "d.moreno@proton.me", plan: "Performance", status: "active", joined: "2022-01-19", lastVisit: "5h ago", avatar: avatar("photo-1506794778202-cad84cf45f1d") },
  { id: "m4", name: "Chloe Bennett", email: "chloe.b@gmail.com", plan: "Performance", status: "trial", joined: "2026-05-28", lastVisit: "30m ago", avatar: avatar("photo-1534528741775-53994a69daeb") },
  { id: "m5", name: "Omar Haddad", email: "omar.h@gmail.com", plan: "Essential", status: "active", joined: "2024-11-08", lastVisit: "3d ago", avatar: avatar("photo-1507003211169-0a1dd7228f2d") },
  { id: "m6", name: "Yuki Tanaka", email: "yuki.t@gmail.com", plan: "Performance", status: "frozen", joined: "2023-09-21", lastVisit: "3w ago", avatar: avatar("photo-1531427186611-ecfd6d936c79") },
  { id: "m7", name: "Sara Lindqvist", email: "sara.l@gmail.com", plan: "Essential", status: "active", joined: "2025-02-12", lastVisit: "6h ago", avatar: avatar("photo-1488426862026-3ee34a7d66df") },
  { id: "m8", name: "Marcus Bell", email: "m.bell@gmail.com", plan: "Performance", status: "trial", joined: "2026-06-01", lastVisit: "1h ago", avatar: avatar("photo-1492562080023-ab3db95bfbce") },
];

const bookings = [
  { id: "b1", member: "James Whitfield", className: "Iron Forge", trainer: "Marcus Vale", time: "Mon 06:00", status: "confirmed" },
  { id: "b2", member: "Amara Singh", className: "Apex Conditioning", trainer: "Elena Frost", time: "Wed 06:00", status: "confirmed" },
  { id: "b3", member: "Diego Moreno", className: "The Sweet Science", trainer: "Andre Okafor", time: "Tue 18:00", status: "confirmed" },
  { id: "b4", member: "Chloe Bennett", className: "Flow State Yoga", trainer: "Sofia Reyes", time: "Mon 19:30", status: "waitlist" },
  { id: "b5", member: "Omar Haddad", className: "Inferno HIIT", trainer: "Elena Frost", time: "Thu 19:00", status: "confirmed" },
  { id: "b6", member: "Yuki Tanaka", className: "Movement Lab", trainer: "Kai Nakamura", time: "Thu 12:00", status: "cancelled" },
  { id: "b7", member: "Sara Lindqvist", className: "Endurance Engine", trainer: "Nadia Volkov", time: "Sat 08:00", status: "confirmed" },
];

const adminStats = {
  members: 4218,
  activeToday: 642,
  classesToday: 26,
  revenueMonth: 487300,
  bookingsWeek: 1840,
  retention: 94,
  newSignups: 38,
  occupancy: 78,
};

const revenueSeries = [
  { label: "Jan", value: 392 },
  { label: "Feb", value: 418 },
  { label: "Mar", value: 441 },
  { label: "Apr", value: 459 },
  { label: "May", value: 472 },
  { label: "Jun", value: 487 },
];

export interface RouteResult {
  status: number;
  body: unknown;
}

// Resolve a request to a JSON result. method + path (e.g. "/admin/stats") + body.
export function handleRoute(method: string, path: string, body: unknown): RouteResult {
  const ok = (b: unknown): RouteResult => ({ status: 200, body: b });

  // Public catalog
  if (method === "GET") {
    switch (path) {
      case "/":
      case "/health":
        return ok({ ok: true, service: "iron-ash-api" });
      case "/classes":
        return ok(classes);
      case "/trainers":
        return ok(trainers);
      case "/plans":
        return ok(plans);
      case "/products":
        return ok(products);
      case "/testimonials":
        return ok(testimonials);
      case "/facilities":
        return ok(facilities);
      case "/stats":
        return ok(stats);
      case "/settings":
        return ok(settings);
      case "/admin/stats":
        return ok(adminStats);
      case "/admin/settings":
        return ok(settings);
      case "/admin/members":
        return ok(members);
      case "/admin/bookings":
        return ok(bookings);
      case "/admin/revenue-series":
        return ok(revenueSeries);
    }
  }

  // Admin settings write (the app-control functions).
  if (method === "PATCH" && path === "/admin/settings") {
    const patch = (body ?? {}) as Partial<AppSettings>;
    for (const key of Object.keys(patch) as (keyof AppSettings)[]) {
      if (key in settings && patch[key] !== undefined) {
        // @ts-expect-error narrow assignment across union
        settings[key] = patch[key];
      }
    }
    return ok(settings);
  }

  return { status: 404, body: { error: "Not found", path } };
}
