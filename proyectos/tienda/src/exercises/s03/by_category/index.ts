import type { Category, Product } from "../../../types/product";



export function byCategory(list: Product[], category: Category): Product[]{
    const productByCategory = list.filter((p) => p.category===category);
    return productByCategory;
}

// Pregunta · ¿Qué devuelve byCategory([], 'audio')?
// Resultado: []
// ¿Da error o devuelve algo con sentido? ¿Por qué?: No da error y devuelve algo con
// sentido: filter sobre un array vacío no recorre nada y devuelve otro array vacío [],
// que significa "no hay productos de esa categoría".