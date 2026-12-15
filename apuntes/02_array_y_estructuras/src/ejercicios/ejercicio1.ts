// Enunciado: Descripción del ejercicio
// Autor: Nombre y apellidos
// Investigación: Fuentes consultadas
//


// como tipabamos un array:

const activos: boolean[] = { true, false, true, true};
const nombres: string[] = ["pepe", "Luis", "carlos"];

//nueva forma:
const edades: Array<number> = [12, 22, 18];

const precios = [65, 34, 23];

//arrays con mas de un tipo
//
const valores: (string | number)[] = ["Ana", 25, "Luis", 56];

const personas: [string, number] = ["Ana", 45];

//leer elementos de un array
console.log(nombres[0]);
nombres[0] = "Don Pepe";

//insertar y eliminar en ultimo ligar y al cominezo del array

//el metodo push muta ek array(modifica el contenido del mmismo algo prohibido en react);
nombres.push("Sara");

//eliminamos el ultimo elemento de un array
console.log(nombres.pop());

//añadir al comienzo del array
nombres.unshift("Pedro");

//eliminar del comienzo del array
nombres.shift();

//metodos que mutan t ni mutan
//push(),pop(),shift(),unshift(),splice(),sort(),reverse()
//


//métodd slice() <= devuelve una parte del array sin mutar el array

const numeros: number[] = [10, 20, 30, 40, 50];
const parte: Array<number> = numeros.slice(1, 4); //[20,30,40]

//metodo splice <-- eliminar, añadir o sustituir elementos del array
numeros.splice(1, 2);

//*******copiar Arrays Spread Operator

const num: number[] = [1, 2, 3];
const numCopia: number[] = [...num]; // tiene una copia con [1,2,3]

// recorrer un array

//for(let i=1;i<num.length;i++)

//for of cuando solo quereemos el valor

for (const precio of precios) {
  console.log(precio);
}

//forEach() se uso mucho en react

precios.forEach((precio, indice) => {
  console.log(`Precio: ${precio} - Posicion: ${indice}`)
})

//metodos que uasn funciones callback
//
//forEach(), map(), filter(), find() <--- ***** muy importantes para react
//un callback es una funcion por tanto esos métodos reciben como pa´rametro una función

