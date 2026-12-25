export interface Movie {
  id: number;
  title: string;
  poster: string;
  rating: number;
  year: number;
  genre: string[];
  director: string;
  duration: number; // in minutes
  description: string;
  cast: string[];
}
