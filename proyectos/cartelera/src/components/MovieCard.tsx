
import type { Movie } from '../types/movie';

type MovieCardProps = {
  movie: Movie;
};

export function MovieCard({ movie }: MovieCardProps) {
  const isTop = movie.rating >= 7.5;

  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">

      <img
        src={movie.image}
        alt={movie.title}
        className="w-full h-64 object-cover rounded-lg"
      />

      <h2 className="text-lg font-semibold text-slate-900 mt-3">
        {movie.title}
      </h2>

      <p className="text-sm text-slate-500">
        {movie.year} ┬À {movie.minutes} min ┬À {movie.genre}
      </p>

      <p className="mt-3 text-2xl font-bold text-indigo-700">
        {movie.rating.toFixed(1)}
      </p>

      {isTop && (
        <span className="mt-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
          Recomendada
        </span>
      )}

    </article>
  );
}

