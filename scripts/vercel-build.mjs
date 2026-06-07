// Vercel build: regenerate the API data bundle, clear the dev API URL so the
// site uses same-origin /api, then export the Expo web build. See playbook §6.
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const run = (cmd, cwd = root) =>
  execSync(cmd, { cwd, stdio: "inherit", env: { ...process.env, EXPO_PUBLIC_API_URL: "" } });

// 1. Regenerate the serverless data bundle.
run("node scripts/gen-api-data.mjs");

// 2. Export the static web build (prod must use same-origin /api).
delete process.env.EXPO_PUBLIC_API_URL;
run("npx expo export -p web", join(root, "apps", "mobile"));

console.log("[vercel-build] done");
