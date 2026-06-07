// Express mock API for LOCAL dev (http://localhost:4000). Mirrors api/_store.ts.
// Imports the catalog from @iron/data directly (run via tsx, which handles TS).
import express from "express";
import cors from "cors";
import {
  classes,
  trainers,
  plans,
  products,
  testimonials,
  facilities,
  stats,
} from "@iron/data";

const app = express();
app.use(cors());
app.use(express.json());

// ── Mutable in-memory store (mirrors api/_store.ts) ───────────────────────
interface AppSettings {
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

const av = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=120&q=80`;

const members = [
  { id: "m1", name: "James Whitfield", email: "james.w@gmail.com", plan: "Black Label", status: "active", joined: "2021-03-14", lastVisit: "2h ago", avatar: av("photo-1500648767791-00dcc994a43e") },
  { id: "m2", name: "Amara Singh", email: "amara.singh@outlook.com", plan: "Black Label", status: "active", joined: "2022-07-02", lastVisit: "1d ago", avatar: av("photo-1438761681033-6461ffad8d80") },
  { id: "m3", name: "Diego Moreno", email: "d.moreno@proton.me", plan: "Performance", status: "active", joined: "2022-01-19", lastVisit: "5h ago", avatar: av("photo-1506794778202-cad84cf45f1d") },
  { id: "m4", name: "Chloe Bennett", email: "chloe.b@gmail.com", plan: "Performance", status: "trial", joined: "2026-05-28", lastVisit: "30m ago", avatar: av("photo-1534528741775-53994a69daeb") },
  { id: "m5", name: "Omar Haddad", email: "omar.h@gmail.com", plan: "Essential", status: "active", joined: "2024-11-08", lastVisit: "3d ago", avatar: av("photo-1507003211169-0a1dd7228f2d") },
  { id: "m6", name: "Yuki Tanaka", email: "yuki.t@gmail.com", plan: "Performance", status: "frozen", joined: "2023-09-21", lastVisit: "3w ago", avatar: av("photo-1531427186611-ecfd6d936c79") },
  { id: "m7", name: "Sara Lindqvist", email: "sara.l@gmail.com", plan: "Essential", status: "active", joined: "2025-02-12", lastVisit: "6h ago", avatar: av("photo-1488426862026-3ee34a7d66df") },
  { id: "m8", name: "Marcus Bell", email: "m.bell@gmail.com", plan: "Performance", status: "trial", joined: "2026-06-01", lastVisit: "1h ago", avatar: av("photo-1492562080023-ab3db95bfbce") },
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

// ── Routes ────────────────────────────────────────────────────────────────
app.get("/api/health", (_req, res) => res.json({ ok: true, service: "iron-ash-api" }));
app.get("/api/classes", (_req, res) => res.json(classes));
app.get("/api/trainers", (_req, res) => res.json(trainers));
app.get("/api/plans", (_req, res) => res.json(plans));
app.get("/api/products", (_req, res) => res.json(products));
app.get("/api/testimonials", (_req, res) => res.json(testimonials));
app.get("/api/facilities", (_req, res) => res.json(facilities));
app.get("/api/stats", (_req, res) => res.json(stats));
app.get("/api/settings", (_req, res) => res.json(settings));

app.get("/api/admin/stats", (_req, res) => res.json(adminStats));
app.get("/api/admin/settings", (_req, res) => res.json(settings));
app.get("/api/admin/members", (_req, res) => res.json(members));
app.get("/api/admin/bookings", (_req, res) => res.json(bookings));
app.get("/api/admin/revenue-series", (_req, res) => res.json(revenueSeries));

app.patch("/api/admin/settings", (req, res) => {
  const patch = (req.body ?? {}) as Partial<AppSettings>;
  for (const key of Object.keys(patch) as (keyof AppSettings)[]) {
    if (key in settings && patch[key] !== undefined) {
      // @ts-expect-error union narrow
      settings[key] = patch[key];
    }
  }
  res.json(settings);
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`\n  IRON & ASH mock API → http://localhost:${PORT}/api\n`);
});
