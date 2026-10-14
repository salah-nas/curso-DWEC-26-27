import { products } from "./data/products";

const prices = [10, 20, 30];

const doubles = prices.map(precio => precio * 2);

console.log(doubles);

//devolver un array con los precio de los productos con el iva incluido

//repaso de metodos filter, find, finIndex, some, every e Includes
//

products
  .filter(product => product > 3)
  .map(product => product.name)
  .some(name => name === 'Auriculares') //True
  .every(name => name === 'Auriculares') //Todos -> Falso
  .includes(name => name === 'Auriculares') //True
  .indexOf(name => name === 'Auriculares')//posicion o -1 si no lo encuentra


products
  .find(product => product.category === 'peripherals')// me devuelve todo el objeto que cumple ese condicion

//reduce
//
console.log(products[0]?.vat ?? "No existe la clave")

//si esto de la izq es null o undefined ?? entonces devuelve esto
//

//calcular el valor total de todos mis productos suma de prcio * stock
//[].reduce((Acumulador,elemento que itera, index, arrayPartida) => , valorInicial)
products.reduce((totalProductsValue, product) => totalProductsValue + product.price * product.stock, 0)

//sort() -> ordenar MUTA(malo)

//toSorted() ordenacion ascendente
//slice -> bueno splice -> malo
