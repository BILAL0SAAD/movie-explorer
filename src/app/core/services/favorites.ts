import { Injectable, signal, computed, effect } from '@angular/core';
import { Movie } from '../../models/movie';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  // Signal to store favorite movie IDs (we store IDs, not full movie objects)
  private favoriteIds = signal<number[]>([]);

  // Computed signal for favorite count (automatically updates)
  favoriteCount = computed(() => this.favoriteIds().length);

  constructor() {
    // Load favorites from localStorage when service starts
    this.loadFavoritesFromStorage();

    // Save to localStorage whenever favorites change
    effect(() => {
      const ids = this.favoriteIds();
      localStorage.setItem('movie-favorites', JSON.stringify(ids));
      console.log('Favorites saved to localStorage:', ids);
    });
  }

  // Check if a movie is in favorites
  isFavorite(movieId: number): boolean {
    return this.favoriteIds().includes(movieId);
  }

  // Add movie to favorites
  addToFavorites(movie: Movie): void {
    const currentIds = this.favoriteIds();
    if (!currentIds.includes(movie.id)) {
      this.favoriteIds.set([...currentIds, movie.id]);
      console.log(`Added "${movie.title}" to favorites`);
    }
  }

  // Remove movie from favorites
  removeFromFavorites(movieId: number): void {
    const currentIds = this.favoriteIds();
    const newIds = currentIds.filter((id) => id !== movieId);
    this.favoriteIds.set(newIds);
    console.log(`Removed movie ${movieId} from favorites`);
  }

  // Toggle favorite status
  toggleFavorite(movie: Movie): void {
    if (this.isFavorite(movie.id)) {
      this.removeFromFavorites(movie.id);
    } else {
      this.addToFavorites(movie);
    }
  }

  // Get all favorite movie IDs (for components that need the raw signal)
  getFavoriteIds() {
    return this.favoriteIds.asReadonly(); // Read-only version
  }

  // Get favorite movies using MovieService
  getFavoriteMovies(allMovies: Movie[]): Movie[] {
    const ids = this.favoriteIds();
    return allMovies.filter((movie) => ids.includes(movie.id));
  }

  // Clear all favorites
  clearAllFavorites(): void {
    this.favoriteIds.set([]);
    console.log('All favorites cleared');
  }

  // Load favorites from localStorage
  private loadFavoritesFromStorage(): void {
    try {
      const stored = localStorage.getItem('movie-favorites');
      if (stored) {
        const ids = JSON.parse(stored);
        if (Array.isArray(ids)) {
          this.favoriteIds.set(ids);
          console.log('Loaded favorites from localStorage:', ids);
        }
      }
    } catch (error) {
      console.error('Error loading favorites from localStorage:', error);
    }
  }
}
