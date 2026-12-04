import {
  createList,
  createProductItem,
  createSearchInput,
  createTitle,
  getElement,
} from './components/dom'
import { initialsProducts } from './services/products'
import './style.css'
import type { Product } from './types/product';

const app = getElement("#app", HTMLDivElement);
const miNombre = createTitle("Salah")
const searchInput = createSearchInput();
const list = createList();

//declaración de funciones

app.append(miNombre, searchInput, list);

//list.replaceChildren(...initialsProducts.map(createProductItem));

//pinta los productos que recibo

function paint(products: readonly Product[]): void {
  const items = products.map((product) => {
    const item = createProductItem(product);
    return item;

  })
  list.replaceChildren(...items)
}

//una funcion para cada pulsacion de tecla que le de

searchInput.addEventListener("input", () => {
  const text = searchInput.value.trim().toLowerCase()

  paint(initialsProducts.filter((p) => p.name.toLowerCase().includes(text)));
});

paint(initialsProducts);

