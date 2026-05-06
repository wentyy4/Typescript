import { getElement } from "./modules/dom/elements.js";
import { initCounters } from "./modules/animation/counters.js";
import { initRevealAnimation } from "./modules/animation/reveal.js";
import { initModal, openModal } from "./modules/modal/modal.js";
import { initPosts } from "./modules/posts/posts.js";
import { initScrollProgress } from "./modules/scroll/progress.js";
import { initThemeToggle } from "./modules/theme/theme.js";

function initLandingPage(): void {
  getElement<HTMLButtonElement>("openDemoModal").addEventListener("click", (): void => {
    openModal("Це модальне вікно відкрито після click event на головній кнопці.");
  });

  getElement<HTMLButtonElement>("openContactModal").addEventListener("click", (): void => {
    openModal("Робота містить шаблон HTML/CSS, TypeScript, fetch API, scroll listeners та анімації.");
  });

  initModal();
  initPosts();
  initThemeToggle();
  initScrollProgress();
  initRevealAnimation();
  initCounters();
}

initLandingPage();
