import { writeFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import { privacyIsDraft, siteOrigin, termsAreDraft } from "./src/config/site.ts";

export default defineConfig({
  site: siteOrigin() ?? undefined,
  output: "static",
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
  integrations: [
    {
      name: "sitemap-when-configured",
      hooks: {
        "astro:build:done": ({ dir }) => {
          const origin = siteOrigin();
          if (!origin) return;
          const paths = ["/", "/faq", "/support"];
          if (!privacyIsDraft()) paths.push("/privacy");
          if (!termsAreDraft()) paths.push("/terms");
          const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${origin}${path === "/" ? "/" : path}</loc></url>`).join("\n")}
</urlset>
`;
          writeFileSync(new URL("sitemap.xml", dir), body);
        },
      },
    },
  ],
});
