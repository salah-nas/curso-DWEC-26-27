// src/main.ts
import { students } from './services/students';
import { average, isPassed, passedStudents } from './utils/grades';

console.log(`Media: ${average(students).toFixed(2)}`);         // Media: 6.25
console.log(`Aprobados: ${passedStudents(students).length}`);  // Aprobados: 3

// const averageText = document.getElementById("average");
const averageText = document.querySelector("#average");
const listU = document.querySelector("#student-list");

if (!(averageText instanceof HTMLParagraphElement)) {
  throw new Error("Falta el párrafo con ide average");
}

if (!(listU instanceof HTMLUListElement)) {
  throw new Error("Falta la etiqueta <ul>");
}

averageText.textContent = `Media: ${average(students).toFixed(2)}`

for (const student of students) {
  const item = document.createElement("li");
  item.textContent = `Estudiante: ${student.name} --- Nota: ${student.grade}`
  item.style.color = isPassed(student) ? "green" : "red";
  listU.appendChild(item);
}
listU

//en el ul me aparezcan todos los alumnos con todas las notas
//
////crear un input que busque por alumno y devuelva un dialogo la nota ue tiene
//
const searchGrade = document.createElement("input");
searchGrade.type = "text";
searchGrade.placeholder = "Buscar alumno por nombre";

document.body.appendChild(searchGrade);

searchGrade.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const nombre = searchGrade.value.trim();

    const alumno = students.find(
      student => student.name.toLowerCase() === nombre.toLowerCase()
    );

    if (alumno) {
      alert(`El alumno ${alumno.name} tiene una nota de ${alumno.grade}`);
    } else {
      alert("No se ha encontrado al alumno");
    }
  }
});
