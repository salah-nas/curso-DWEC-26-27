// Enunciado: Proyecto creación de una Tienda
// Autor: Salah NE
// Investigación:
//

//----- Importaciones --------
import type { Product } from "./types/product";
import { products } from "./data/products";
import { soldOutNames } from "./exercises/s02/sold_out_names";
import { byCategory } from "./exercises/s03/by_category";
import { priceOf } from "./exercises/s04/price_of";
import { canBuy } from "./exercises/s05/can_buy";
import { allInStock } from "./exercises/s06/think";

//mostrar todos los productos
console.log("Catálogo de productos TechStore", products);

//mostrar del primer producto
const first: Product | undefined = products[0];
console.log("Primer producto: ", first);

//mostrar del primer producto precio
console.log("Precio del primer producto: ", first.price);

//ej02 · productos agotados (nombres)
console.log("ej02", soldOutNames(products));

//ej03 · productos por categoría (solo nombres, para que se lea bien en consola)
console.log("ej03", byCategory(products, "audio").map((p) => p.name));
console.log("ej03", byCategory(products, "monitors").map((p) => p.name));
console.log("ej03", byCategory([], "audio"));

//ej04 · precio por id (null si no existe)
console.log("ej04", priceOf(products, 3));
console.log("ej04", priceOf(products, 99));

//ej05 · ¿se puede comprar?
console.log(
  "ej05",
  canBuy(products, 1, 2), // teclado, hay 5 → true
  canBuy(products, 1, 6), // teclado, pide 6 y solo hay 5 → false
  canBuy(products, 2, 1), // ratón agotado → false
  canBuy(products, 99, 1), // no existe → false
  canBuy(products, 1, 0), // 0 unidades → false
);

//ej06 · caso límite de every con tienda vacía
console.log("ej06", allInStock([]));
