// Fixes expo-router hoisting in the npm-workspaces monorepo.
// @expo/cli hoists to the root but expo-router must resolve from apps/mobile.
// If apps/mobile/node_modules/expo-router is missing, symlink it from the root.
import { existsSync, mkdirSync, symlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const appModules = join(root, "apps", "mobile", "node_modules");
const rootModules = join(root, "node_modules");

const pkgsToLink = ["expo-router"];

for (const pkg of pkgsToLink) {
  const target = join(rootModules, pkg);
  const link = join(appModules, pkg);
  if (existsSync(target) && !existsSync(link)) {
    try {
      mkdirSync(appModules, { recursive: true });
      symlinkSync(target, link, "junction");
      console.log(`[fix-expo-hoisting] linked ${pkg} -> apps/mobile/node_modules`);
    } catch (e) {
      console.warn(`[fix-expo-hoisting] could not link ${pkg}: ${e.message}`);
    }
  }
}
