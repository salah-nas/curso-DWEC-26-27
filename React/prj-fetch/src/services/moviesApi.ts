import type { Movie, MoviesResponse } from "../types/movies";

//Funciones que se traen la data de la api:
export const API_URL = "http://192.168.50.119:1492";

//Ahora una funcion que se traiga la data. Esa funcion es asincrona
export async function getMovies(
  signal: AbortSignal,
): Promise<Movie[] | string> {
  try {
    const response = await fetch(`${API_URL}/api/movies`, { signal });
    if (!response.ok) throw new Error("Error");
    const data: MoviesResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error(`Error al realizar la petición ${error}`);
    return "Error";
  }
}

export async function getOneMovie(
  id: number,
  signal: AbortSignal,
): Promise<Movie> {
  const response = await fetch(`${API_URL}/api/movies/${id}`, { signal });
  if (!response.ok)
    throw new Error(`Error ${response.status}: Pelicula no encontrada`);
  const movie: Movie = await response.json();
  return movie;
}
