function openFromHash(): void {
  const id = window.location.hash.replace(/^#/, "");
  if (!id) return;
  const target = document.getElementById(id);
  if (target instanceof HTMLDetailsElement) target.open = true;
}

export function startFaq(): void {
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
}
