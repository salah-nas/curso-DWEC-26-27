// Unión de literales: solo estos tres géneros son válidos
export type Genre = 'drama' | 'comedia' | 'animación';

export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: Genre;
  minutes: number;
  rating: number; // de 0 a 10
  image: string;
};
