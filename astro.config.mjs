import { writeFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import { privacyIsDraft, siteUrl, termsAreDraft } from "./src/config/site.ts";

const published = siteUrl();

export default defineConfig({
  site: published ?? undefined,
  base: published ? `${new URL(published).pathname}/`.replace("//", "/") : "/",
  output: "static",
  trailingSlash: "ignore",
  // Keep the spaces between inline elements on separate lines. The default, "jsx", removes them.
  compressHTML: true,
  build: {
    format: "directory",
  },
  integrations: [
    {
      name: "sitemap-when-configured",
      hooks: {
        "astro:build:done": ({ dir }) => {
          if (!published) return;
          const paths = ["/", "/faq/", "/support/"];
          if (!privacyIsDraft()) paths.push("/privacy/");
          if (!termsAreDraft()) paths.push("/terms/");
          const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${published}${path}</loc></url>`).join("\n")}
</urlset>
`;
          writeFileSync(new URL("sitemap.xml", dir), body);
        },
      },
    },
  ],
});
