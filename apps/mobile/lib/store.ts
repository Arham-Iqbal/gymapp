// Client-side state (Zustand + AsyncStorage). Auth, bookings, cart, favorites.
// Selectors must return primitives/arrays — never freshly-allocated objects (§10).
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Product } from "@iron/data";

// ── Auth ────────────────────────────────────────────────────────────────
export type Role = "member" | "guest";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  plan: string;
}

interface AuthState {
  user: User | null;
  login: (email: string, name?: string) => void;
  signup: (name: string, email: string, plan: string) => void;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, name) =>
        set({
          user: {
            id: "u-" + Date.now(),
            name: name || email.split("@")[0].replace(/^\w/, (c) => c.toUpperCase()),
            email,
            role: "member",
            plan: "Performance",
          },
        }),
      signup: (name, email, plan) =>
        set({ user: { id: "u-" + Date.now(), name, email, role: "member", plan } }),
      logout: () => set({ user: null }),
    }),
    { name: "iron-auth", storage: createJSONStorage(() => AsyncStorage) }
  )
);

// ── Bookings ────────────────────────────────────────────────────────────
export interface Booking {
  id: string;
  classId: string;
  classTitle: string;
  slotId: string;
  day: string;
  time: string;
  studio: string;
  trainer: string;
  bookedAt: number;
}

interface BookingState {
  bookings: Booking[];
  book: (b: Omit<Booking, "id" | "bookedAt">) => void;
  cancel: (id: string) => void;
  isBooked: (slotId: string) => boolean;
}

export const useBookings = create<BookingState>()(
  persist(
    (set, get) => ({
      bookings: [],
      book: (b) =>
        set((s) => ({
          bookings: [...s.bookings, { ...b, id: "bk-" + Date.now(), bookedAt: Date.now() }],
        })),
      cancel: (id) => set((s) => ({ bookings: s.bookings.filter((b) => b.id !== id) })),
      isBooked: (slotId) => get().bookings.some((b) => b.slotId === slotId),
    }),
    { name: "iron-bookings", storage: createJSONStorage(() => AsyncStorage) }
  )
);

// ── Cart ────────────────────────────────────────────────────────────────
export interface CartLine {
  product: Product;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  add: (product: Product, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (product, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.product.id === product.id);
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                l.product.id === product.id ? { ...l, qty: l.qty + qty } : l
              ),
            };
          }
          return { lines: [...s.lines, { product, qty }] };
        }),
      remove: (productId) => set((s) => ({ lines: s.lines.filter((l) => l.product.id !== productId) })),
      setQty: (productId, qty) =>
        set((s) => ({
          lines:
            qty <= 0
              ? s.lines.filter((l) => l.product.id !== productId)
              : s.lines.map((l) => (l.product.id === productId ? { ...l, qty } : l)),
        })),
      clear: () => set({ lines: [] }),
    }),
    { name: "iron-cart", storage: createJSONStorage(() => AsyncStorage) }
  )
);

// ── Favorites (class ids) ───────────────────────────────────────────────
interface FavState {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}

export const useFavorites = create<FavState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id],
        })),
      has: (id) => get().ids.includes(id),
    }),
    { name: "iron-favs", storage: createJSONStorage(() => AsyncStorage) }
  )
);
