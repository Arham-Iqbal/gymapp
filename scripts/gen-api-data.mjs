// Pre-bundles the shared data package into a plain JS file the serverless
// function can import at runtime (Node can't run .ts; Vercel won't reliably
// bundle a symlinked workspace package). See playbook §7-B.
import { build } from "esbuild";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

await build({
  entryPoints: [join(root, "packages", "data", "src", "index.ts")],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: join(root, "api", "_data.js"),
});

console.log("[gen-api-data] wrote api/_data.js");
