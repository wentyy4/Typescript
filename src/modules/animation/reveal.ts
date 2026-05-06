export function initRevealAnimation(): void {
  const revealItems: NodeListOf<HTMLElement> = document.querySelectorAll<HTMLElement>(".reveal");
  const observer: IntersectionObserver = new IntersectionObserver(
    (entries: IntersectionObserverEntry[]): void => {
      entries.forEach((entry: IntersectionObserverEntry): void => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item: HTMLElement): void => observer.observe(item));
}
