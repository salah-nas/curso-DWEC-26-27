import { products } from "../../data/products";

products.map(p => p.category)

//solucion: usar un set para tener valores unicos
//
//no usa posiciones.

//como se declara: new Set<tipo>();
const tags = new Set<string>();

//como se añade
tags.add('Ciencia ficción');
tags.add('Terror');

//como se ve el tamaño del set
tags.size;

//como se si un elemento esta dentro del set
tags.has('Terror') //<-- true muy rápido

//como borramos
tags.delete('Terror');

const categoryNoRep = new Set<string>(...products.map(p => p.category))

//crear un a funcion que le pase como parametro un array de numeros y devuelva true
//false si hay repetidos o no

export function hasDuplicates(ids: number[]): boolean {
  const noRep = new Set(ids);
  return noRep.size != ids.length;
}

hasDuplicates([])

//ejemplificacmos con un set una lista de peliculas ya vistas
//
//con la primera pelicula repetida o que he visto mas de una vez
export function firstView(idPeli: number[]): number {
  const listMovieSee = new Set<number>();

  for (const id of ids) {
    listMovieSee.has(id) ? id : ids

  }
}



