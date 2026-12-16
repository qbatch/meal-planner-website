/**
 * Where a page or a file in `public/` is served. GitHub Pages puts a project site in a
 * subfolder, so every internal link needs the base path. Pages end in a slash because that
 * is their final address; without it, each click costs a redirect.
 */
export function path(to: string): string {
  const [file = "", hash] = to.split("#");
  const slash = file.endsWith("/") || /\.\w+$/.test(file) ? "" : "/";
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${file}${slash}${hash ? `#${hash}` : ""}`;
}
