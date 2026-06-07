// Vercel serverless function — mirrors the Express mock API.
// Robust path resolution under framework:null (playbook §7-C).
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleRoute } from "./_store";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Resolve the path segments robustly (playbook §7-C).
  const qp = req.query.path;
  let segments: string[];
  if (typeof qp === "string") segments = qp.split("/").filter(Boolean);
  else if (Array.isArray(qp) && qp.length) segments = qp as string[];
  else segments = (req.url ?? "").split("?")[0].replace(/^\/api/, "").split("/").filter(Boolean);
  const path = "/" + segments.join("/");

  let body: unknown = req.body;
  if (typeof body === "string" && body.length) {
    try {
      body = JSON.parse(body);
    } catch {
      /* leave as-is */
    }
  }

  const result = handleRoute(req.method ?? "GET", path, body);
  res.status(result.status).json(result.body);
}
