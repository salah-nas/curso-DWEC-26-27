import type { Product } from "../../../types/product";

export function priceOf(list: Product[], id: number): number | null {
  const product = list.find((p) => p.id === id);

  if (product === undefined) {
    return null;
  }

  return product.price;
}

// Pregunta · ¿Por qué no es buena idea devolver 0 cuando el producto no existe?
// Respuesta: porque 0 es un precio válido (un producto que costaría 0 €): quien reciba
// el 0 no podría distinguir si el producto no existe o si existe y es gratis. Con null
// el "no existe" se ve claro y quien llama puede avisar al usuario.