import {
  createTask,
  toggleDone,
  rename,
  removeDone,
  editTask,
} from "./todolist";

import type { Task, Priority } from "../../../types/task";

let tasks: Task[] = [
  { id: 1, title: "Estudiar", priority: "high" as Priority, done: false },
  { id: 2, title: "Leer", priority: "low" as Priority, done: true },
  { id: 3, title: "Hacer ejercicio", priority: "medium" as Priority, done: false },
];

console.log("Lista inicial:", tasks);

// 1. CREATE TASK
tasks = createTask(tasks, "Comprar", "high" as Priority);
console.log("1. createTask:", tasks);

// 2. TOGGLE DONE
tasks = toggleDone(tasks, 1);
console.log("2. toggleDone:", tasks);

// 3. RENAME
tasks = rename(tasks, 3, "Hacer ejercicio físico");
console.log("3. rename:", tasks);

// 4. REMOVE DONE
tasks = removeDone(tasks, 2);
console.log("4. removeDone:", tasks);

// 5. EDIT TASK
tasks = editTask(tasks, 1, {
  title: "Estudiar TypeScript",
  priority: "medium" as Priority,
});
console.log("5. editTask:", tasks);

console.log("Resultado final:", tasks);
