export function getElement<T extends HTMLElement>(id: string): T {
  const element: HTMLElement | null = document.getElementById(id);

  if (!element) {
    throw new Error(`Element with id "${id}" was not found.`);
  }

  return element as T;
}
