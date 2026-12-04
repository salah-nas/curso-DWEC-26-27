


// test-examen-v4 - Mi biblioteca

import {
  createBookForm,
  createBookItem,
  createList,
  createSearchInput,
  createTitle,
  getElement
} from "./components/dom";

import { DEFAULT_COVER, initialBooks } from "./services/books";

import type { AppState, Book } from "./types/book";

import "./style.css";
import { loadBooks, saveBooks } from "./services/storage";

const app = getElement("#app", HTMLDivElement);

// Título
// Buscador
const searchInput = createSearchInput();
const form = createBookForm();

const formError = document.createElement("p");
formError.setAttribute("role", "alert");
formError.tabIndex = -1;

form.append(formError);

const counter = document.createElement("p");
const storageMessage = document.createElement("p");
storageMessage.setAttribute("role", "status");

const list = createList();

// Estado inicial
let state: AppState = {
  books: loadBooks() ?? initialBooks,
  search: ""
};

// Añadir elementos a la aplicación
app.append(
  createTitle("Mi Biblioteca", "h1"),
  searchInput,
  form,
  counter,
  storageMessage,
  list
);

function persistentBooks(): void {
  storageMessage.textContent = saveBooks(state.books) ? "" : "No se han guardado en el localStorage";
}


function render(): void {

  // Calcular lo que se ve
  const text = state.search.trim().toLowerCase();

  // Filtrar libros
  const visible: readonly Book[] = state.books.filter(
    (b: Book) =>
      b.title.toLowerCase().includes(text) ||
      b.author.toLowerCase().includes(text)
  );

  // Crear elementos de los libros
  const items = visible.map((book: Book) =>
    createBookItem(
      book,

      // Marcar o desmarcar favorito
      (id: number) => {
        state.books = state.books.map((b: Book) =>
          b.id === id
            ? { ...b, favorite: !b.favorite }
            : b
        );

        render();
      },

      // Eliminar libro
      (id: number) => {
        state.books = state.books.filter(
          (b: Book) => b.id !== id
        );

        localStorage.setItem(
          "books",
          JSON.stringify(state.books)
        );
        persistentBooks();
        render();
      }
    )
  );

  // Actualizar lista
  list.replaceChildren(...items);

  // Contar favoritos
  const favorites = state.books.filter(
    book => book.favorite
  ).length;

  counter.textContent =
    `Mostrando ${visible.length} de ${state.books.length}. Favoritos: ${favorites}`;
}


// Evento del buscador
searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  render();
});

// Evento del formulario
form.addEventListener("submit", (e) => {

  e.preventDefault();

  // Recoger datos del formulario
  const data = new FormData(form);

  const title = String(data.get("title") ?? "").trim();
  const author = String(data.get("author") ?? "").trim();
  const year = Number(data.get("year"));

  // Validar título
  if (title === "") {
    formError.textContent = "Escribe el titulo del libro";
    formError.focus();
    return;
  }

  // Validar autor
  if (author === "") {
    formError.textContent = "Escribe el autor del libro";
    formError.focus();
    return;
  }

  // Validar año
  const currentYear = new Date().getFullYear();

  if (
    !Number.isInteger(year) ||
    year < 0 ||
    year > currentYear
  ) {
    formError.textContent =
      "El año no puede ser negativo ni superior al actual";

    formError.focus();
    return;
  }

  formError.textContent = "";

  // Crear nuevo ID: uno más que el máximo de los ID existentes
  const newId: number =
    state.books.length > 0
      ? Math.max(...state.books.map(book => book.id)) + 1
      : 1;

  // Añadir libro
  state = {
    ...state,
    books: [
      ...state.books,
      {
        id: newId,
        title,
        author,
        year,
        cover: DEFAULT_COVER,
        favorite: false,
      }
    ]
  };
  // Guardar en localStorage
  localStorage.setItem(
    "books",
    JSON.stringify(state.books)
  );

  // Limpiar formulario
  form.reset();

  // Actualizar pantalla
  render();
});

// Pintar los libros inicialmente
render();

