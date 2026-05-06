var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { getElement } from "../dom/elements.js";
import { openModal } from "../modal/modal.js";
const postsGrid = getElement("postsGrid");
const postsStatus = getElement("postsStatus");
const loadPostsButton = getElement("loadPosts");
let postsLoaded = false;
export function loadPosts() {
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
export function renderPosts(posts) {
    postsGrid.innerHTML = posts
        .map((post) => `
        <article class="post-card reveal is-visible">
          <h3>${post.title}</h3>
          <p>${post.body}</p>
        </article>
      `)
        .join("");
}
export function initPosts() {
    loadPostsButton.addEventListener("click", loadPosts);
}
