const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function startDemo(): void {
  const root = document.querySelector<HTMLElement>("[data-demo]");
  if (!root) return;

  const plan = root.querySelector<HTMLButtonElement>("[data-plan]");
  const live = root.querySelector<HTMLElement>("[data-live]");
  let timer = 0;
  let selected = "";

  const say = (message: string) => {
    if (live) live.textContent = message;
  };

  const setPhase = (phase: "pending" | "playing" | "done") => {
    document.documentElement.dataset.demo = phase;
    if (plan) {
      plan.disabled = phase === "playing";
      plan.textContent = phase === "done" ? "Play again" : "Plan my week";
    }
  };

  const showView = (choice: string) => {
    root.querySelectorAll<HTMLElement>("[data-view]").forEach((element) => {
      element.classList.toggle("is-off", element.dataset.view !== choice);
    });
    root.querySelectorAll<HTMLButtonElement>("[data-swap]").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.swap === choice ? "true" : "false");
    });
  };

  const clearHighlight = () => {
    selected = "";
    root.querySelectorAll(".day").forEach((day) => day.classList.remove("is-hit", "is-dim"));
    root.querySelectorAll<HTMLButtonElement>(".g-item").forEach((button) => {
      button.setAttribute("aria-pressed", "false");
    });
  };

  const visibleItem = (key: string) => {
    const list = root.querySelector<HTMLElement>(".grocery-result:not(.is-off)");
    return list?.querySelector<HTMLButtonElement>(`[data-key="${key}"]`) ?? null;
  };

  const highlight = (key: string, lead = "") => {
    clearHighlight();
    const item = visibleItem(key);
    if (!item) {
      say(lead ? `${lead}Grocery list updated.` : "That item is no longer on the list.");
      return;
    }
    selected = key;
    item.setAttribute("aria-pressed", "true");
    const days = (item.dataset.days ?? "").split(" ").filter(Boolean);
    root.querySelectorAll<HTMLElement>(".day").forEach((day) => {
      const id = day.dataset.day ?? "";
      day.classList.add(days.includes(id) ? "is-hit" : "is-dim");
    });
    const name = item.dataset.name ?? "That item";
    const dinners = item.dataset.dinners ?? "the planned dinners";
    say(`${lead}${name}. Used by ${dinners}.`);
  };

  const currentChoice = () =>
    root.querySelector<HTMLButtonElement>("[data-swap][aria-pressed='true']")?.dataset.swap ?? "pasta";

  plan?.addEventListener("click", () => {
    window.clearTimeout(timer);
    if (document.documentElement.dataset.demo === "done") {
      showView("pasta");
      clearHighlight();
      setPhase("pending");
      say("Week cleared.");
      return;
    }
    showView("pasta");
    clearHighlight();
    if (reducedMotion()) {
      setPhase("done");
      say("Week planned. Seven dinners, and the grocery list is ready.");
      return;
    }
    setPhase("playing");
    say("Planning the week.");
    timer = window.setTimeout(() => {
      setPhase("done");
      say("Week planned. Seven dinners, and the grocery list is ready.");
    }, 1300);
  });

  root.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const swap = target.closest<HTMLButtonElement>("[data-swap]");
    if (swap?.dataset.swap) {
      const choice = swap.dataset.swap;
      if (choice === currentChoice()) return;
      const keep = selected;
      showView(choice);
      const dinner = swap.textContent?.replace(/\s+/g, " ").trim() ?? "another dinner";
      if (keep) highlight(keep, `Wednesday is now ${dinner}. `);
      else say(`Wednesday is now ${dinner}. Grocery list updated.`);
      return;
    }

    const item = target.closest<HTMLButtonElement>(".g-item");
    if (!item || item.closest(".is-off")) return;
    const key = item.dataset.key ?? "";
    const name = item.dataset.name ?? "That item";
    if (!key) return;
    if (selected === key) {
      clearHighlight();
      say(`${name} cleared.`);
      return;
    }
    highlight(key);
  });
}
