import { useEffect, useState } from "react";
import { getMovies } from "./services/moviesApi";
import { PacmanLoader } from "react-spinners";
import MovieList from "./components/MovieList";
import type { Movie } from "./types/movies";
import MovieDetail from "./components/MovieDetail";

function App() {
  //Estados basicos
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //Estado que guarde el id que seleccione
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getMovies(controller.signal);
        setMovies(data);
      } catch (error) {
        if (controller.signal.aborted)
          return setError(
            error instanceof Error ? error.message : "Error, en la conexión",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    //Limpiamos la respuesta con abort
    return () => controller.abort();
  }, []);

  function handleDelete(id: number): void {
    setMovies((moviesPrev) => moviesPrev.filter((movie) => movie.id !== id));
  }
  return (
    <div>
      <main>
        <h1>Cartelera</h1>
        {error && <p role="alert">{error}</p>}
        {loading && <PacmanLoader color="#f59e0b" />}
        {!loading &&
          !error &&
          (selectedId === null ? (
            {/* <MovieList */ }
              {/* movies={movies} */}
        {/* onSelect={setSelectedId} */}
        {/*   onDelete={handleDelete} */}
        {/* /> */}


        ) : (
        <MovieDetail id={selectedId} onClose={() => setSelectedId(null)} />
          ))}
      </main>
    </div>
  );
}
export default App;
