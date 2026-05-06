"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const body = document.body;
const modal = getElement("infoModal");
const modalText = getElement("modalText");
const scrollProgress = getElement("scrollProgress");
const postsGrid = getElement("postsGrid");
const postsStatus = getElement("postsStatus");
const loadPostsButton = getElement("loadPosts");
const themeToggle = getElement("themeToggle");
let postsLoaded = false;
function getElement(id) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`Element with id "${id}" was not found.`);
    }
    return element;
}
function openModal(message) {
    modalText.textContent = message;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
}
function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
}
function revealOnScroll() {
    const revealItems = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.18 });
    revealItems.forEach((item) => observer.observe(item));
}
function animateCounters() {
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
function loadPosts() {
    return __awaiter(this, void 0, void 0, function* () {
        if (postsLoaded) {
            openModal("Пости вже завантажені з JSONPlaceholder і показані у секції API.");
            return;
        }
        postsStatus.textContent = "Завантаження даних...";
        loadPostsButton.disabled = true;
        try {
            const response = yield fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");
            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }
            const posts = (yield response.json());
            renderPosts(posts);
            postsLoaded = true;
            postsStatus.textContent = `Завантажено ${posts.length} постів з JSONPlaceholder.`;
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Unknown error";
            postsStatus.textContent = `Не вдалося завантажити дані: ${message}`;
            loadPostsButton.disabled = false;
        }
    });
}
function renderPosts(posts) {
    postsGrid.innerHTML = posts
        .map((post) => `
        <article class="post-card reveal is-visible">
          <h3>${post.title}</h3>
          <p>${post.body}</p>
        </article>
      `)
        .join("");
}
function bindEvents() {
    getElement("openDemoModal").addEventListener("click", () => {
        openModal("Це модальне вікно відкрито після click event на головній кнопці.");
    });
    getElement("openContactModal").addEventListener("click", () => {
        openModal("Робота містить шаблон HTML/CSS, TypeScript, fetch API, scroll listeners та анімації.");
    });
    getElement("closeModal").addEventListener("click", closeModal);
    loadPostsButton.addEventListener("click", loadPosts);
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
    document.addEventListener("scroll", updateScrollProgress, { passive: true });
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark");
    });
}
bindEvents();
revealOnScroll();
animateCounters();
updateScrollProgress();
