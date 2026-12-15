// Enunciado: ejercicios repaso de metodos de los arrays
// Autor: Salahdin NE
// Investigación: Fuentes consultadas
//

// creamos el tipo de objetos
const notas: number[] = [6, 8, 4, 9, 7];

// crear la función
function miFuncion(numero: number): void {

}

// función que muestre todas las notas
function showNotes(notas: number[]): void {
  // Corrección: agregamos 'const' para evitar el ReferenceError
  for (const nota of notas) {
    console.log(nota);
  }
}

// función que calcule la media de las notas
function mediaNotas(notas: number[]){
  let sumaNotas = 0;
  let media = 0;
  for(const nota of notas){
    sumaNotas+= nota;
  }
  media = sumaNotas / notas.length -1
  return media
}
// función que muestre la mayor nota y la posición de esa nota 
function mayorNota(notas: number[]){
  let mayorNota = 0;
  let posición = 0;
  
  for(const nota of notas){
    mayorNota = nota;
    if(mayorNota > nota){
      mayorNota = nota;
      for (let i = 0; i < notas.length; i++) {
       posición = i;
        return posición
      }
      return mayorNota;
    }
    
  }
}
// función que calcule la mediana de las notas

// función que devuelve un array con notas junto con la nota pasada como parámetro
function arrayNotas(notas: number[]){
  const copiaArray : number[] = [...notas];
  return copiaArray;
}
// función que elimina una nota, recibe el array notas y como segundo parámetro 1 o -1,
// si es 1, elimina la primera posición del array y devuelve una copia,
// si es -1 elimina la última posición del array devuelve una copia.
// No mutamos el array del parámetro ojo y me lo demostráis haciendo un clg del array
// del parámetro para asegurar que no lo has mutado


// ----------------- función de ejecución -----------

export function ejercicio2(): void {
  showNotes(notas);
}