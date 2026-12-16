import type { APIRoute } from "astro";
import { siteUrl } from "../config/site";

export const GET: APIRoute = () => {
  const url = siteUrl();
  const lines = ["User-agent: *", "Allow: /"];
  if (url) lines.push(`Sitemap: ${url}/sitemap.xml`);
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
