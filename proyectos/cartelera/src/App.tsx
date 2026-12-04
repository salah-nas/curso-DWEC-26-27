
import { Header } from './components/Header';
import { MovieList } from './components/MovieList';
import { movies } from './data/movies';

const totalMinutes = movies.reduce(
  (sum, movie) => sum + movie.minutes,
  0
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        title="Cartelera DAW"
        subtitle={`${movies.length} películas · ${totalMinutes} minutos en total`}
      />

      <main className="mx-auto max-w-5xl p-6">
        <MovieList movies={movies} />
      </main>
    </div>
  );
}

