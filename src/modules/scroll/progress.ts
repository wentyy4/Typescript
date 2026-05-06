import { getElement } from "../dom/elements.js";

const scrollProgress: HTMLElement = getElement<HTMLElement>("scrollProgress");

export function updateScrollProgress(): void {
  const scrollTop: number = window.scrollY;
  const pageHeight: number = document.documentElement.scrollHeight - window.innerHeight;
  const progress: number = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
}

export function initScrollProgress(): void {
  document.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();
}
