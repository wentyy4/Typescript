import { getElement } from "../dom/elements.js";
const body = document.body;
const themeToggle = getElement("themeToggle");
export function initThemeToggle() {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark");
    });
}
