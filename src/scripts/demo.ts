/**
 * The hero demo: empty plates, a planned week, and the grocery list it needs.
 * The phase is on <html data-demo>, set before first paint, so CSS does the showing.
 */
type Phase = "pending" | "playing" | "done";

const PLAY_MS = 1500;

export function startDemo(): void {
  const root = document.querySelector<HTMLElement>("[data-demo]");
  const plan = root?.querySelector<HTMLButtonElement>("[data-plan]");
  const swap = root?.querySelector<HTMLButtonElement>("[data-swap]");
  const live = root?.querySelector<HTMLElement>("[data-live]");
  if (!root || !plan || !swap || !live) return;

  const page = document.documentElement;
  const days = [...root.querySelectorAll<HTMLElement>("[data-day]")];
  const lists = [...root.querySelectorAll<HTMLElement>("[data-list]")];
  const choices = lists.map((list) => list.dataset.view ?? "");
  let choice = 0;
  let selected = "";

  const say = (message: string) => {
    live.textContent = message;
  };

  const setPhase = (phase: Phase) => {
    page.dataset.demo = phase;
    plan.disabled = phase === "playing";
    const label = plan.querySelector("[data-plan-label]");
    if (label) label.textContent = { pending: "Plan my week", playing: "Planning…", done: "Start over" }[phase];
  };

  const select = (name: string) => {
    selected = name;
    let used: string[] = [];
    for (const item of root.querySelectorAll<HTMLButtonElement>("[data-item]")) {
      const on = item.dataset.item === name;
      item.setAttribute("aria-pressed", String(on));
      if (on && !item.closest("[hidden]")) {
        used = (item.dataset.days ?? "").split(" ");
        say(`${name}: for ${item.dataset.dinners}.`);
      }
    }
    if (used.length === 0) selected = "";
    for (const day of days) {
      day.classList.toggle("is-used", used.includes(day.dataset.day ?? ""));
      day.classList.toggle("is-unused", used.length > 0 && !used.includes(day.dataset.day ?? ""));
    }
  };

  const showWednesday = (index: number) => {
    const scroll = lists[choice]?.querySelector(".sheet-scroll")?.scrollTop ?? 0;
    choice = index;
    for (const element of root.querySelectorAll<HTMLElement>("[data-view]")) {
      element.hidden = element.dataset.view !== choices[index];
    }
    const next = lists[index]?.querySelector(".sheet-scroll");
    if (next) next.scrollTop = scroll;
  };

  const finish = () => {
    setPhase("done");
    say("Planned 7 dinners. The grocery list is ready.");
  };

  plan.addEventListener("click", () => {
    const restarting = page.dataset.demo === "done";
    select("");
    showWednesday(0);
    if (restarting) {
      setPhase("pending");
      say("The week is empty again.");
    } else if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
    } else {
      setPhase("playing");
      window.setTimeout(finish, PLAY_MS);
    }
  });

  swap.addEventListener("click", () => {
    const keep = selected;
    showWednesday((choice + 1) % choices.length);
    select(keep);
    const dinner = root.querySelector('[data-day="wed"] .day-dinner:not([hidden])')?.textContent?.replace(/\s+/g, " ").trim();
    say(`Wednesday is now ${dinner}. The grocery list has changed to match.`);
  });

  root.addEventListener("click", (event) => {
    const item = event.target instanceof Element ? event.target.closest<HTMLButtonElement>("[data-item]") : null;
    if (item?.dataset.item) select(item.dataset.item === selected ? "" : item.dataset.item);
  });
}
