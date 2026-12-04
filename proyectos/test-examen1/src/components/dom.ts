import type { Product } from "../types/product";

export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error("Error en el selector de tipos");
  }
  return element;
}

// componente1 : recibe un texto y devuelve un <h1>

export function createTitle(text: string): HTMLHeadingElement {
  const title = document.createElement("h1");
  title.textContent = text;
  return title;
}

export function createSearchInput(): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Buscar Producto ...";
  return input;
}

// componente 3 --> un <ul> vacio

export function createList(): HTMLUListElement {
  return document.createElement("ul");
}

// componente 4 --> recibe un producto y devuelve su li bonito

export function createProductItem(product: Product): HTMLLIElement {
  const item = document.createElement("li");
  const text = document.createElement("span");
  const icon = document.createElement("button");
  text.textContent = `${product.name} --- ${product.price.toFixed(2)} €`;
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Borrar";
  icon.innerHTML = "☆";
  item.append(text, button, icon);
  return item;
}

export function createFooter(name: string): HTMLElement {
  const footer = document.createElement('footer');
  const text = document.createElement("h3");
  text.textContent = `${name} fecha: 10/11/2026`;
  footer.style.backgroundColor = "grey";
  footer.append(text);
  return footer;

}


