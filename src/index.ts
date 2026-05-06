type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const body: HTMLElement = document.body;
const modal: HTMLElement = getElement<HTMLElement>("infoModal");
const modalText: HTMLElement = getElement<HTMLElement>("modalText");
const scrollProgress: HTMLElement = getElement<HTMLElement>("scrollProgress");
const postsGrid: HTMLElement = getElement<HTMLElement>("postsGrid");
const postsStatus: HTMLElement = getElement<HTMLElement>("postsStatus");
const loadPostsButton: HTMLButtonElement = getElement<HTMLButtonElement>("loadPosts");
const themeToggle: HTMLButtonElement = getElement<HTMLButtonElement>("themeToggle");

let postsLoaded: boolean = false;

function getElement<T extends HTMLElement>(id: string): T {
  const element: HTMLElement | null = document.getElementById(id);

  if (!element) {
    throw new Error(`Element with id "${id}" was not found.`);
  }

  return element as T;
}

function openModal(message: string): void {
  modalText.textContent = message;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(): void {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

function updateScrollProgress(): void {
  const scrollTop: number = window.scrollY;
  const pageHeight: number = document.documentElement.scrollHeight - window.innerHeight;
  const progress: number = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
}

function revealOnScroll(): void {
  const revealItems: NodeListOf<HTMLElement> = document.querySelectorAll<HTMLElement>(".reveal");
  const observer: IntersectionObserver = new IntersectionObserver(
    (entries: IntersectionObserverEntry[]): void => {
      entries.forEach((entry: IntersectionObserverEntry): void => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item: HTMLElement): void => observer.observe(item));
}

function animateCounters(): void {
  const counters: NodeListOf<HTMLElement> = document.querySelectorAll<HTMLElement>("[data-counter]");

  counters.forEach((counter: HTMLElement): void => {
    const target: number = Number(counter.dataset.counter ?? "0");
    let current: number = 0;
    const step: number = Math.max(1, Math.ceil(target / 32));

    const timer: number = window.setInterval((): void => {
      current += step;
      counter.textContent = String(Math.min(current, target));

      if (current >= target) {
        window.clearInterval(timer);
      }
    }, 36);
  });
}

async function loadPosts(): Promise<void> {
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

function renderPosts(posts: Post[]): void {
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

function bindEvents(): void {
  getElement<HTMLButtonElement>("openDemoModal").addEventListener("click", (): void => {
    openModal("Це модальне вікно відкрито після click event на головній кнопці.");
  });

  getElement<HTMLButtonElement>("openContactModal").addEventListener("click", (): void => {
    openModal("Робота містить шаблон HTML/CSS, TypeScript, fetch API, scroll listeners та анімації.");
  });

  getElement<HTMLButtonElement>("closeModal").addEventListener("click", closeModal);
  loadPostsButton.addEventListener("click", loadPosts);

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

  document.addEventListener("scroll", updateScrollProgress, { passive: true });

  themeToggle.addEventListener("click", (): void => {
    body.classList.toggle("dark");
  });
}

bindEvents();
revealOnScroll();
animateCounters();
updateScrollProgress();
