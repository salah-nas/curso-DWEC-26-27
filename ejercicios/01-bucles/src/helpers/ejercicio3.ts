//Ejercicio uso de filter map y otros en typscript
//Crear programa me muestre el nombre de todos los alumnos
//calcule la nota media de cada alumno
//mostrar alumno con nota media mas alta
//calcular la media global de la clase



//para declarar tipos de objetos en typescript uso type y el objeto comienza siempre en mayusc

//----------declaracion de tipos--------------
type Alumno = {
    nombre: string;
    edad: number;
    notas: number[];
}

//------------declaracion de variables---------------

const alumnado : Alumno[]= [

    {nombre: "Luis", edad: 22, notas: [5,4,6,3]},
    {nombre: "Sara", edad: 24, notas: [5,6,9,3]},
    {nombre: "Marta", edad: 22, notas: [4,4,2,3]},
    {nombre: "Antonio", edad: 21, notas: [8,2,6,3]},
    {nombre: "Lucas", edad: 21, notas: [4,6,8,8]},
    {nombre: "Maria", edad: 21, notas: [8,5,7,7]},

]

//obten los nombre(solo los nombre) de todos los alumnos

function obtenerNombres(alumnos : Alumno[]){
    return alumnos.map((alumno) => alumno.nombre);
}

//calcula la nota media de cada alumno

function calcularMediaAlumnos(alumnos : Alumno[]){
    return alumnos.map(alumno => ({
        nombre: alumno.nombre,
        media: alumno.notas.reduce((a,b) => a+b, 0) / alumno.notas.length
    }));
}

//muestra el alumno con la nota media mas alta

function alumnoConMayorMedia(alumnos : Alumno[]){
    const medias = calcularMediaAlumnos(alumnos);
    return medias.reduce((max, actual) => actual.media > max.media ? actual : max);
}

