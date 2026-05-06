import { getElement } from "../dom/elements.js";

const modal: HTMLElement = getElement<HTMLElement>("infoModal");
const modalText: HTMLElement = getElement<HTMLElement>("modalText");

export function openModal(message: string): void {
  modalText.textContent = message;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

export function closeModal(): void {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

export function initModal(): void {
  getElement<HTMLButtonElement>("closeModal").addEventListener("click", closeModal);

  modal.addEventListener("click", (event: MouseEvent): void => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event: KeyboardEvent): void => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}
