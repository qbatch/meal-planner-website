import type { APIRoute } from "astro";
import { siteOrigin } from "../config/site";

export const GET: APIRoute = () => {
  const origin = siteOrigin();
  const lines = ["User-agent: *", "Allow: /"];
  if (origin) lines.push(`Sitemap: ${origin}/sitemap.xml`);
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
