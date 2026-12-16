/**
 * The light/dark button in the header. The site follows the device until the button is used.
 * Base.astro applies a saved choice before first paint.
 */
type Theme = "light" | "dark";

const system = window.matchMedia("(prefers-color-scheme: dark)");

export function startTheme(): void {
  const root = document.documentElement;
  const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
  if (!button) return;

  const device = (): Theme => (system.matches ? "dark" : "light");
  const current = (): Theme => (root.dataset.theme as Theme | undefined) ?? device();

  const refresh = () => {
    const label = current() === "dark" ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", label);
    button.title = label;
    // The browser's own bars take the page colour.
    for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
      const own = meta.media.includes("dark") ? "dark" : "light";
      meta.content = (root.dataset.theme ?? own) === "dark" ? "#14110F" : "#FBF7F2";
    }
  };

  button.addEventListener("click", () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    // Choosing what the device already uses goes back to following the device.
    const follow = next === device();
    if (follow) delete root.dataset.theme;
    else root.dataset.theme = next;
    try {
      if (follow) localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked. The choice then lasts for this page only.
    }
    refresh();
  });
  system.addEventListener("change", refresh);
  refresh();
}
