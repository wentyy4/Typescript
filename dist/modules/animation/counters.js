export function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    counters.forEach((counter) => {
        var _a;
        const target = Number((_a = counter.dataset.counter) !== null && _a !== void 0 ? _a : "0");
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 32));
        const timer = window.setInterval(() => {
            current += step;
            counter.textContent = String(Math.min(current, target));
            if (current >= target) {
                window.clearInterval(timer);
            }
        }, 36);
    });
}
