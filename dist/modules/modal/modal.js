import { getElement } from "../dom/elements.js";
const modal = getElement("infoModal");
const modalText = getElement("modalText");
export function openModal(message) {
    modalText.textContent = message;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
}
export function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
}
export function initModal() {
    getElement("closeModal").addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
        }
    });
}
