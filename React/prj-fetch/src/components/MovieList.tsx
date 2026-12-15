import type { Movie } from "../types/movies";
import MovieCard from "./MovieCard";

type MovieListProprs = {
  movies: Movie[];
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};
function MovieList({ movies, onSelect, onDelete }: MovieListProprs) {
  return (
    <section>
      <search>
        <form>
          <div>
            <label> Buscar por título</label>
            <input id="q" name="q" type="search" />
          </div>
          <button type="submit">Buscar</button>
        </form>
      </search>

      <p>{movies.length} peliculas</p>
      <ul>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onSelect={onSelect}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
}

export default MovieList;
