/**
- createTask
- toggleDone
- rename
- removeDone
- editTask
- pendingByPriority

 */

import type { Priority, Task } from "../../../types/task";


export function createTask(list: Task[], title: string, priority: Priority): Task[] {

  const id = list.reduce((max, t) => Math.max(max, t.id), 0) + 1
  return [...list, { id, title, priority, done: false }]
}

export const toggleDone = (list: Task[], id: number): Task[] => list
.map(t => t.id === id ? {...t, done: !t.done} : t)

export function rename(list: Task[], id: number, title: string) : Task[] {
    const clean = title.trim();
    if(clean === '') return list;
    return list.map((t) => (t.id === id ? { ...t, title: clean } : t));


}

export const removeDone = (list: Task[], id: number): Task[] => {
    return list.filter(t => t.id === id)[0].done ? list.filter(t => t.id != id): list
}

export function editTask(list: Task[], id:number, changes: Partial<Omit<Task, 'id'>>): Task[]{

    return list.map(t => (t.id === id ? { ...t, ...changes}: t))
}



