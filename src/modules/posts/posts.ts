import { getElement } from "../dom/elements.js";
import { openModal } from "../modal/modal.js";
import type { Post } from "../../types/post.js";

const postsGrid: HTMLElement = getElement<HTMLElement>("postsGrid");
const postsStatus: HTMLElement = getElement<HTMLElement>("postsStatus");
const loadPostsButton: HTMLButtonElement = getElement<HTMLButtonElement>("loadPosts");

let postsLoaded: boolean = false;

export async function loadPosts(): Promise<void> {
  if (postsLoaded) {
    openModal("Пости вже завантажені з JSONPlaceholder і показані у секції API.");
    return;
  }

  postsStatus.textContent = "Завантаження даних...";
  loadPostsButton.disabled = true;

  try {
    const response: Response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const posts: Post[] = (await response.json()) as Post[];
    renderPosts(posts);
    postsLoaded = true;
    postsStatus.textContent = `Завантажено ${posts.length} постів з JSONPlaceholder.`;
  } catch (error: unknown) {
    const message: string = error instanceof Error ? error.message : "Unknown error";
    postsStatus.textContent = `Не вдалося завантажити дані: ${message}`;
    loadPostsButton.disabled = false;
  }
}

export function renderPosts(posts: Post[]): void {
  postsGrid.innerHTML = posts
    .map(
      (post: Post): string => `
        <article class="post-card reveal is-visible">
          <h3>${post.title}</h3>
          <p>${post.body}</p>
        </article>
      `
    )
    .join("");
}

export function initPosts(): void {
  loadPostsButton.addEventListener("click", loadPosts);
}
