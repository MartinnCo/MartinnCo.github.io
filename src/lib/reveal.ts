/** Fades content in the first time it scrolls into view. */
const TARGETS = [
  ".section > :not(.grid, .cards, .columns)",
  ".section > :is(.grid, .cards, .columns) > *",
  ".case > article > *",
  ".case > section > :not(.gallery)",
  ".case .gallery > *",
  ".case > aside",
].join(",");
const STAGGER_MS = 70;

export function revealOnScroll() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver(
    (entries) => {
      // Jumped past (End key, anchor link): show without animating.
      document.querySelectorAll(".reveal-wait").forEach((el) => {
        if (el.getBoundingClientRect().bottom > 0) return;
        observer.unobserve(el);
        el.classList.remove("reveal-wait");
      });
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          observer.unobserve(target);
          const el = target as HTMLElement;
          el.style.animationDelay = `${i * STAGGER_MS}ms`;
          el.classList.replace("reveal-wait", "reveal-in");
          el.addEventListener(
            "animationend",
            () => {
              el.classList.remove("reveal-in");
              el.style.animationDelay = "";
            },
            { once: true },
          );
        });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );

  // Only what is still below the fold is hidden, so nothing on screen flickers
  // and the page stays readable if this script never runs.
  document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add("reveal-wait");
    observer.observe(el);
  });
}
