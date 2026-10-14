import type { Product } from "../../../types/product";

export function soldOutNames(products: Product[]): string[] {

  const stockValido = products.filter((p) => p.stock === 0);
  const nameProduct = stockValido.map((p) => p.name);

  return nameProduct;

}
