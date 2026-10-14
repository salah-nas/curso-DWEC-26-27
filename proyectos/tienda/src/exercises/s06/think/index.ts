import type { Product } from "../../../types/product";

export const allInStock = (list: Product[]): boolean => list.every((p) =>
p.stock > 0);

// Pregunta 1 · ¿Qué devuelve allInStock([])?
// Resultado: true

// Pregunta 2 · ¿Es una respuesta razonable para una tienda sin productos? ¿Por qué?
// Respuesta: No. Decir que "todos los productos tienen stock" cuando no hay ningún
// producto es engañoso: every sobre un array vacío devuelve true porque no existe
// ningún elemento que incumpla la condición, pero una tienda vacía no puede vender nada.

// Pregunta 3 · ¿Cómo cambiarías la función para que una tienda vacía devuelva false?
// Respuesta (escribe el código en una línea):
// const allInStock = (list: Product[]): boolean => list.length > 0 && list.every((p) => p.stock > 0);
