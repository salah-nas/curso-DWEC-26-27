import { useEffect, useState } from "react";
import { API_URL, getOneMovie } from "../services/moviesApi";
import type { Movie } from "../types/movies";

type MoviedetailProp = {
  id: number;
  onClose: () => void;
};

function MovieDetail({ id, onClose }: MoviedetailProp) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    getOneMovie(id, controller.signal)
      .then((data) => setMovie(data))
      .catch((error) => {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error ? error.message : `Error desconocido`,
          );
      });
    //Limpiamos la respuesta con abort
    return () => controller.abort();
  }, [id]);

  return (
    <aside>
      <button type="button" onClick={onClose}>
        Volver
      </button>
      {error && <p>{error}</p>}
      {!error && movie && (
        <div>
          <img
            src={`${API_URL}${movie.poster_path}`}
            alt={`Pelicula: ${movie.title}`}
            width={200}
            height={300}
          />
          <div>
            <h2>{movie.title}</h2>
            <p>
              Estreno: {movie.release_date} 📅 Nota:{""}
              {movie.vote_average.toFixed(1)}
            </p>
            <p>{movie.overview}</p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default MovieDetail;
