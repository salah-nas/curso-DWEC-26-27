import type { Book } from "../types/book";

export function getElement<T extends Element>(
  selector: string,
  type: new () => T
): T {
  const element = document.querySelector(selector);

  if (!(element instanceof type)) {
    throw new Error("No encuentro el selector esperado");
  }

  return element;
}

export function createTitle(
  text: string
): HTMLHeadingElement {
  const title = document.createElement("h1");
  title.textContent = text;
  return title;
}

// Un search para buscar los libros
export function createSearchInput(): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Buscar por título o por autor ...";
  return input;
}

// Necesito un Ul para pintar con li todos los libros
export function createList(): HTMLUListElement {
  const list = document.createElement("ul");
  list.className = "catalog";
  return list;
}

export function createBookItem(
  book: Book,
  onToggleFavorite: (id: number) => void,
  onDelete: (id: number) => void,
): HTMLLIElement {
  const item = document.createElement("li");

  const cover = document.createElement("img");
  cover.src = book.cover;
  cover.alt = `Portada de ${book.title}`;

  const title = document.createElement("strong");
  title.textContent = book.title;

  const details = document.createElement("span");
  details.textContent = `${book.author}, ${book.year}`;

  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.textContent = book.favorite ? "★ Favorito" : "♡ Favorito";

  // Acción al botón
  favButton.addEventListener("click", () => onToggleFavorite(book.id));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Borrar";

  // Acción del botón borrar
  deleteButton.addEventListener("click", () => onDelete(book.id));

  // Añadimos al li todos los elementos
  item.append(cover, title, details, favButton, deleteButton);

  return item;
}

export function createBookForm(): HTMLFormElement {
  const form = document.createElement("form");
  form.noValidate = true; //esro es para evitar los avisos que por defecto genera html5

  const titleInput = document.createElement("input");
  titleInput.name = "title";
  titleInput.placeholder = "Título";
  titleInput.required = true;

  const authorInput = document.createElement("input");
  authorInput.name = "author";
  authorInput.placeholder = "Autor";
  authorInput.required = true;

  const yearInput = document.createElement("input");
  yearInput.name = "year";
  yearInput.type = "number";
  yearInput.placeholder = "Año";
  yearInput.required = true;

  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Añadir";

  form.append(titleInput, authorInput, yearInput, button);

  return form;
}
