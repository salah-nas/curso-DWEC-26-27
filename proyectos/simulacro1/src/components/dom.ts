import type { Game } from "../types/game;;;

export function getElement<T extends Element>(
  selector: string,
  type: new () => T
): T {
  const element = document.querySelector(selector);

  if (!element instanceof type) {
    throw new Error("No encuentro el selector esperado");
  }
}

export function createTitle(
  text: string
): HTMLHeadingElement {
  const title = document.createElement("h1");
  title.textContent = text;
  return title;
}

export function createSearchInput(): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Buscar videojuego ...";
  return input;
}

export function createList(): HTMLUListElement {
  const li = document.createElement("li");
  li.className = "catalog";
  return li;
}


export function createGameForm(): HTMLFormElement {

}

export function createGameItem(
  game: Game
  onToggleState: (id: number) => void,
  onDelete: (id: number) => void
): HTMLLIElement {

  const item = document.createElement("li");

}


