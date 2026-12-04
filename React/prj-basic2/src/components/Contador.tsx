import { useState } from "react";

type ContadorProps = {
  room: string;
  capacity: number;
};

function Contador({ room, capacity }: ContadorProps) {
  const [people, setPeople] = useState(0);
  const isFull = people >= capacity;

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-300">
      <h2 className="text-xl font-bold text-slate-900">Aula {room}</h2>
      <p>
        {people} / {capacity} personas
      </p>
      {isFull && <p className="font-bold text-red-600">¡Aula llena!</p>}
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => setPeople(people - 1)}
          disabled={people === 0}
          className="rounded-lg bg-lime-300 px-4 py-2 disabled:opacity-50"
        >
          Disminuir
        </button>
        <button
          type="button"
          onClick={() => setPeople(people + 1)}
          disabled={isFull}
          className="rounded-lg bg-indigo-500 px-4 py-2 text-white disabled:opacity-50"
        >
          Aumentar
        </button>
      </div>
    </section>
  );
}

export default Contador;
