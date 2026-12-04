
import {
  createFooter,
  createList,
  createProductItem,
  createSearchInput,
  createTitle,
  getElement,
} from './components/dom';
import { initialsProducts } from './services/products';
import './style.css';
import type { Product } from './types/product';

const app = getElement("#app", HTMLDivElement);
const miNombre = createTitle("Salah");
const searchInput = createSearchInput();
const list = createList();



//declaración de funciones

app.append(miNombre, searchInput, list);
const footer = createFooter("Salah");
app.append(footer);
//list.replaceChildren(...initialsProducts.map(createProductItem));

//pinta los productos que recibo

interface AppSate {
  products: readonly Product[];
  search: string;
}

let state: AppSate = { products: initialsProducts, search: "" };

//el render de la libreta y os copia en la pantalla
function render(): void {
  const text = state.search.trim().toLowerCase();
  const visible = state.products.filter(p => p.name.toLowerCase().includes(text));

  const items = visible.map((product) => {
    const item = createProductItem(product);
    item.querySelector("button")?.addEventListener("click", () => {
      //ahora si que cambias la libreta y copiamos otra vez

      state = { ...state, products: state.products.filter(p => p.id != product.id) };
      render();
    });
    return item;
  });

  list.replaceChildren(...items);

}



searchInput.addEventListener("input", () => {
  state = { ...state, search: searchInput.value.trim().toLowerCase() };
  render();
});



render();



