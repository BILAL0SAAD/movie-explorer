export interface Watchlist {
  id: string;
  name: string;
  description: string;
  movies: number[];
  color: string;
  icon: string;
  createdDate: Date;
  isDefault: boolean;
}

export interface WatchlistStats {
  totalWatchlists: number;
  totalMovies: number;
  averageRating: number;
}
