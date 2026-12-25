import { Injectable } from '@angular/core';
import { Movie } from '../../models/movie';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private movies: Movie[] = [
    {
      id: 1,
      title: 'The Shawshank Redemption',
      poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
      rating: 9.3,
      year: 1994,
      genre: ['Drama'],
      director: 'Frank Darabont',
      duration: 142,
      description:
        'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
    },
    {
      id: 2,
      title: 'The Godfather',
      poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
      rating: 9.2,
      year: 1972,
      genre: ['Crime', 'Drama'],
      director: 'Francis Ford Coppola',
      duration: 175,
      description:
        'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
      cast: ['Marlon Brando', 'Al Pacino', 'James Caan'],
    },
    {
      id: 3,
      title: 'The Dark Knight',
      poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
      rating: 9.0,
      year: 2008,
      genre: ['Action', 'Crime', 'Drama'],
      director: 'Christopher Nolan',
      duration: 152,
      description:
        'When the menace known as the Joker wreaks havoc and chaos on Gotham, Batman must accept one of the greatest psychological and physical tests.',
      cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
    },
    {
      id: 4,
      title: 'Pulp Fiction',
      poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
      rating: 8.9,
      year: 1994,
      genre: ['Crime', 'Drama'],
      director: 'Quentin Tarantino',
      duration: 154,
      description:
        'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
      cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
    },
    {
      id: 5,
      title: 'Forrest Gump',
      poster: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
      rating: 8.8,
      year: 1994,
      genre: ['Drama', 'Romance'],
      director: 'Robert Zemeckis',
      duration: 142,
      description:
        'The presidencies of Kennedy and Johnson, Vietnam, Watergate, and other history unfold through the perspective of an Alabama man.',
      cast: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'],
    },
    {
      id: 6,
      title: 'Inception',
      poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
      rating: 8.8,
      year: 2010,
      genre: ['Action', 'Sci-Fi', 'Thriller'],
      director: 'Christopher Nolan',
      duration: 148,
      description:
        "A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea into a CEO's mind.",
      cast: ['Leonardo DiCaprio', 'Marion Cotillard', 'Tom Hardy'],
    },
    {
      id: 7,
      title: 'The Matrix',
      poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
      rating: 8.7,
      year: 1999,
      genre: ['Action', 'Sci-Fi'],
      director: 'Lana Wachowski',
      duration: 136,
      description:
        'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
      cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
    },
    {
      id: 8,
      title: 'Goodfellas',
      poster: 'https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg',
      rating: 8.7,
      year: 1990,
      genre: ['Biography', 'Crime', 'Drama'],
      director: 'Martin Scorsese',
      duration: 146,
      description:
        'The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners.',
      cast: ['Robert De Niro', 'Ray Liotta', 'Joe Pesci'],
    },
    {
      id: 9,
      title: 'Interstellar',
      poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      rating: 8.6,
      year: 2014,
      genre: ['Adventure', 'Drama', 'Sci-Fi'],
      director: 'Christopher Nolan',
      duration: 169,
      description:
        "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    },
    {
      id: 10,
      title: 'The Lion King',
      poster: 'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg',
      rating: 8.5,
      year: 1994,
      genre: ['Animation', 'Adventure', 'Drama'],
      director: 'Roger Allers',
      duration: 88,
      description:
        'Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.',
      cast: ['Matthew Broderick', 'Jeremy Irons', 'James Earl Jones'],
    },
    {
      id: 11,
      title: 'Parasite',
      poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
      rating: 8.5,
      year: 2019,
      genre: ['Comedy', 'Drama', 'Thriller'],
      director: 'Bong Joon Ho',
      duration: 132,
      description:
        'A poor family schemes to become employed by a wealthy family and infiltrate their household by posing as unrelated, highly qualified individuals.',
      cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong'],
    },
    {
      id: 12,
      title: 'Avengers: Endgame',
      poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
      rating: 8.4,
      year: 2019,
      genre: ['Action', 'Adventure', 'Drama'],
      director: 'Anthony Russo',
      duration: 181,
      description:
        "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
      cast: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
    },
  ];

  constructor() {}

  // Get all movies
  getAllMovies(): Movie[] {
    return [...this.movies]; // Return a copy to prevent direct mutation
  }

  // Get movie by ID
  getMovieById(id: number): Movie | undefined {
    return this.movies.find((movie) => movie.id === id);
  }

  // Search movies by title
  searchMovies(query: string): Movie[] {
    if (!query.trim()) {
      return this.getAllMovies();
    }

    const searchTerm = query.toLowerCase().trim();
    return this.movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(searchTerm) ||
        movie.director.toLowerCase().includes(searchTerm) ||
        movie.genre.some((g) => g.toLowerCase().includes(searchTerm)) ||
        movie.cast.some((actor) => actor.toLowerCase().includes(searchTerm))
    );
  }

  // Filter movies by genre
  filterByGenre(genre: string): Movie[] {
    if (!genre) {
      return this.getAllMovies();
    }
    return this.movies.filter((movie) => movie.genre.includes(genre));
  }

  // Get all unique genres
  getAllGenres(): string[] {
    const allGenres = this.movies.flatMap((movie) => movie.genre);
    return [...new Set(allGenres)].sort();
  }

  // Get movies by rating range
  filterByRating(minRating: number, maxRating: number = 10): Movie[] {
    return this.movies.filter(
      (movie) => movie.rating >= minRating && movie.rating <= maxRating
    );
  }
}
