

const phones = new Map<string, string>();

phones.set("Ana", '643537829');
phones.set("Pedro", '629393826');
phones.set("María", '627191819');
phones.set("Marco", '629827190');

console.log(phones.size);
console.log(phones.get("María"));
console.log(phones.get("Isaias")) //<-- undefined

//grades de una clase

const grades = new Map<string, number>([
  ["Ana", 9],
  ["Mario", 5],
  ["Andrés", 4],
]);

//funcion que añada ususarios al map

export function addUser(name: string, grade: number): Map<string, number> {

  return name != undefined && grade >= 0 && grade <= 10 && !grades.has(name) ? grades.set(name, grade) :
    "Datos incompletos";
}

//funcion para obtener la nota de un alumno siempre cuando exista

funcion getGrade(){
}

export function gradeOf(name: string): string {
  const grade = grades.get(name);
  return grade === undefined ? "No tiene nota" : `Nota: ${grade}`;

}

export function constVotes(votes: string[]): Map<string, number> {
  const count = new Map<string, number>();
  for (const vote of votes) {
    const previusVote = count.get(vote) ?? 0;
    count.set(vote, previusVote + 1);

  }

  return count;
}

// agrupar alumnos por clase, Tengo una lista de alumnos y cada uno es d un grupo 2dwec-A o 2DWEC-B
// construir un namesGroup que devuelva cada grupo con sus alumnos respetivos

interface Student {
  name: string;
  group: string;
}



export function namesGroup(students: Student[]): Map<string, string[]> {
  const groups = new Map<string, string[]>();

  for (const student of students) {
    const current = groups.get(student.group) ?? [];
    groups.set(student.group, [...current, student.name])
  }

  return groups;
}





