export type Category = "periféricos" | "monitores" | "GPU";

export interface Product {
  readonly id: number;
  name: string;
  price: number;
  stock: number;
}
