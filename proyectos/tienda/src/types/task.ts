export type Priority = 'low' | 'medium' | 'high';

//una interface es como un contrato con los valores que debe tener y el tipo. Ts firma el contrato y si se rompe se queja
//los elementos de una interface van separados por ; o enter
export interface Task {
  id: number;
  title: string;
  priority: Priority;
  done: boolean;
}
