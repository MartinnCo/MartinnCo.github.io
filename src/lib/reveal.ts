/** Fades content in every time it scrolls into view, from above or below. */
const TARGETS = [
  ".section > :not(.grid, .cards, .columns, dl)",
  ".section > :is(.grid, .cards, .columns, dl) > *",
  ".case > article > *",
  ".case > section > :not(.gallery)",
  ".case .gallery > *",
  ".case > aside",
].join(",");
const STAGGER_MS = 70;
const VISIBLE_SHARE = 0.15;

export function revealOnScroll() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        // Hidden only once fully off screen, so nothing disappears in sight.
        if (!entry.isIntersecting) {
          el.classList.remove("reveal-in");
          el.classList.add("reveal-wait");
          continue;
        }
        // For anything taller than the screen, a share of the screen is enough.
        const height = Math.min(entry.boundingClientRect.height, innerHeight);
        if (entry.intersectionRect.height < VISIBLE_SHARE * height) continue;
        if (!el.classList.contains("reveal-wait")) continue;
        el.style.setProperty("--reveal-delay", `${order++ * STAGGER_MS}ms`);
        el.classList.replace("reveal-wait", "reveal-in");
      }
    },
    { threshold: [0, 0.05, VISIBLE_SHARE] },
  );
  document.querySelectorAll(TARGETS).forEach((el) => observer.observe(el));
}
