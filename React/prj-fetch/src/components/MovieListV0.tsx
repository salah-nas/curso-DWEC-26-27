import type { Movie } from "../types/movies";

type MoviListV0Props = {
  movies: Movie[];
  onSelect: (id: number) => 
};


function MovieListV0({ movies }: MovieListV0Props) {
  return (
    <section>
      <p>
        {`El número de peliculas es: ${movies.length}`}
      </p>
      <ul>
        aqui quiero ver las card con las peliculas
        Tengo que recorrer las peliculas e ir pintando li
        Recorro las peliculas sin moodificar el tamaño del array(.map)
        y en cada iteracion pinto un li
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onSelect={onSelect} onDelete{onDelete} />

        ))}
      </ul>
    </section>;
  )
}

export default MovieListV0;
