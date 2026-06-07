// Resolve the API base in exactly ONE place (playbook §8, §10, §21).
// - Web dev:        EXPO_PUBLIC_API_URL = http://localhost:4000/api
// - Web prod:       "" (empty) → same-origin /api (vercel-build strips the var)
// - Standalone APK: ignore baked-in localhost → "" → offline bundled data
import { Platform } from "react-native";
import Constants from "expo-constants";

const extra = (Constants.expoConfig?.extra ?? {}) as { apiUrl?: string };

const isWeb = Platform.OS === "web";
const RAW = process.env.EXPO_PUBLIC_API_URL || extra.apiUrl || "";
const isLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(RAW);

// On native, never trust a localhost URL — the APK has no local server.
const EXPLICIT = !isWeb && isLocalhost ? "" : RAW;

// Web prod resolves to same-origin "/api"; everything else uses EXPLICIT.
export const API_BASE: string = EXPLICIT || (isWeb ? "/api" : "");

export const ADMIN_EMAIL = process.env.EXPO_PUBLIC_ADMIN_EMAIL || "admin@ironandash.com";
export const ADMIN_PASSWORD = process.env.EXPO_PUBLIC_ADMIN_PASSWORD || "ironclad2024";

export const HAS_API = API_BASE.length > 0;
