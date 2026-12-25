import { Injectable, signal, computed, effect } from '@angular/core';
import { Watchlist, WatchlistStats } from '../../models/watchlist';

@Injectable({
  providedIn: 'root',
})
export class WatchlistsService {
  // Signal to store all watchlists
  private watchlists = signal<Watchlist[]>([]);

  // Computed signals
  allWatchlists = computed(() => this.watchlists());
  watchlistStats = computed(() => this.calculateStats());

  constructor() {
    // Initialize default watchlists
    this.initializeDefaultWatchlists();

    // Load watchlists from localStorage
    this.loadWatchlistsFromStorage();

    // Save watchlists whenever they change
    effect(() => {
      const watchlistsData = this.watchlists();
      this.saveWatchlistsToStorage(watchlistsData);
    });
  }

  // Initialize default watchlists
  private initializeDefaultWatchlists(): void {
    const defaultWatchlists: Watchlist[] = [
      {
        id: 'want-to-watch',
        name: 'Want to Watch',
        description: 'Movies I plan to watch',
        movies: [],
        color: '#3b82f6',
        icon: '📋',
        createdDate: new Date(),
        isDefault: true,
      },
      {
        id: 'currently-watching',
        name: 'Currently Watching',
        description: 'Movies I am currently watching',
        movies: [],
        color: '#10b981',
        icon: '🎬',
        createdDate: new Date(),
        isDefault: true,
      },
      {
        id: 'completed',
        name: 'Completed',
        description: 'Movies I have finished watching',
        movies: [],
        color: '#8b5cf6',
        icon: '✅',
        createdDate: new Date(),
        isDefault: true,
      },
    ];

    this.watchlists.set(defaultWatchlists);
  }

  // Create new watchlist
  createWatchlist(
    name: string,
    description: string,
    color: string,
    icon: string
  ): string {
    const newWatchlist: Watchlist = {
      id: this.generateId(),
      name,
      description,
      movies: [],
      color,
      icon,
      createdDate: new Date(),
      isDefault: false,
    };

    this.watchlists.set([...this.watchlists(), newWatchlist]);
    console.log(`Created watchlist: ${name}`);
    return newWatchlist.id;
  }

  // Add movie to watchlist
  addMovieToWatchlist(watchlistId: string, movieId: number): void {
    const updatedWatchlists = this.watchlists().map((watchlist) => {
      if (watchlist.id === watchlistId && !watchlist.movies.includes(movieId)) {
        return { ...watchlist, movies: [...watchlist.movies, movieId] };
      }
      return watchlist;
    });

    this.watchlists.set(updatedWatchlists);
    console.log(`Added movie ${movieId} to watchlist ${watchlistId}`);
  }

  // Remove movie from watchlist
  removeMovieFromWatchlist(watchlistId: string, movieId: number): void {
    const updatedWatchlists = this.watchlists().map((watchlist) => {
      if (watchlist.id === watchlistId) {
        return {
          ...watchlist,
          movies: watchlist.movies.filter((id) => id !== movieId),
        };
      }
      return watchlist;
    });

    this.watchlists.set(updatedWatchlists);
    console.log(`Removed movie ${movieId} from watchlist ${watchlistId}`);
  }

  // Get specific watchlist
  getWatchlist(watchlistId: string): Watchlist | null {
    return this.watchlists().find((w) => w.id === watchlistId) || null;
  }

  // Get watchlists containing a movie
  getWatchlistsContainingMovie(movieId: number): Watchlist[] {
    return this.watchlists().filter((watchlist) =>
      watchlist.movies.includes(movieId)
    );
  }

  // Check if movie is in watchlist
  isMovieInWatchlist(watchlistId: string, movieId: number): boolean {
    const watchlist = this.getWatchlist(watchlistId);
    return watchlist ? watchlist.movies.includes(movieId) : false;
  }

  // Update watchlist
  updateWatchlist(watchlistId: string, updates: Partial<Watchlist>): void {
    const updatedWatchlists = this.watchlists().map((watchlist) =>
      watchlist.id === watchlistId ? { ...watchlist, ...updates } : watchlist
    );

    this.watchlists.set(updatedWatchlists);
    console.log(`Updated watchlist ${watchlistId}`);
  }

  // Delete watchlist
  deleteWatchlist(watchlistId: string): void {
    const watchlist = this.getWatchlist(watchlistId);
    if (watchlist?.isDefault) {
      console.warn('Cannot delete default watchlist');
      return;
    }

    const updatedWatchlists = this.watchlists().filter(
      (w) => w.id !== watchlistId
    );
    this.watchlists.set(updatedWatchlists);
    console.log(`Deleted watchlist ${watchlistId}`);
  }

  // Move movie between watchlists
  moveMovie(
    movieId: number,
    fromWatchlistId: string,
    toWatchlistId: string
  ): void {
    this.removeMovieFromWatchlist(fromWatchlistId, movieId);
    this.addMovieToWatchlist(toWatchlistId, movieId);
    console.log(
      `Moved movie ${movieId} from ${fromWatchlistId} to ${toWatchlistId}`
    );
  }

  // Get movie count for watchlist
  getMovieCount(watchlistId: string): number {
    const watchlist = this.getWatchlist(watchlistId);
    return watchlist ? watchlist.movies.length : 0;
  }

  // Calculate stats
  private calculateStats(): WatchlistStats {
    const watchlists = this.watchlists();
    const totalMovies = watchlists.reduce(
      (sum, watchlist) => sum + watchlist.movies.length,
      0
    );

    return {
      totalWatchlists: watchlists.length,
      totalMovies,
      averageRating: 0, // This would be calculated with review integration
    };
  }

  // Generate unique ID
  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  // Save to localStorage
  private saveWatchlistsToStorage(watchlists: Watchlist[]): void {
    try {
      localStorage.setItem('movie-watchlists', JSON.stringify(watchlists));
    } catch (error) {
      console.warn('Could not save watchlists to localStorage:', error);
    }
  }

  // Load from localStorage
  private loadWatchlistsFromStorage(): void {
    try {
      const stored = localStorage.getItem('movie-watchlists');
      if (stored) {
        const watchlists = JSON.parse(stored) as Watchlist[];
        // Convert date strings back to Date objects
        const processedWatchlists = watchlists.map((watchlist) => ({
          ...watchlist,
          createdDate: new Date(watchlist.createdDate),
        }));
        this.watchlists.set(processedWatchlists);
        console.log(
          'Loaded watchlists from localStorage:',
          processedWatchlists.length
        );
      }
    } catch (error) {
      console.warn('Could not load watchlists from localStorage:', error);
    }
  }

  // Clear all watchlists
  clearAllWatchlists(): void {
    this.initializeDefaultWatchlists();
    console.log('All watchlists cleared, defaults restored');
  }
}
