import { getElement } from "../dom/elements.js";

const body: HTMLElement = document.body;
const themeToggle: HTMLButtonElement = getElement<HTMLButtonElement>("themeToggle");

export function initThemeToggle(): void {
  themeToggle.addEventListener("click", (): void => {
    body.classList.toggle("dark");
  });
}
