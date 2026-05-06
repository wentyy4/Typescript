export function initCounters(): void {
  const counters: NodeListOf<HTMLElement> = document.querySelectorAll<HTMLElement>("[data-counter]");

  counters.forEach((counter: HTMLElement): void => {
    const target: number = Number(counter.dataset.counter ?? "0");
    let current: number = 0;
    const step: number = Math.max(1, Math.ceil(target / 32));

    const timer: number = window.setInterval((): void => {
      current += step;
      counter.textContent = String(Math.min(current, target));

      if (current >= target) {
        window.clearInterval(timer);
      }
    }, 36);
  });
}
