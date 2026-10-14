// Enunciado: Precio con iva
// Autor: Salah NE
// Investigación:
//

import type { Product } from "../../../types/product";

const VAT = 0.21;


//devolver un array con los precio de los productos con el iva incluido
export function pricesWithVAT(myProducts: Product[]): number[] {
  return myProducts.map(product => Math.round(product.price * (1 + VAT)));
}
