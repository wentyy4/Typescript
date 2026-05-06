import { getElement } from "../dom/elements.js";
const scrollProgress = getElement("scrollProgress");
export function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
}
export function initScrollProgress() {
    document.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();
}
