// components/movie-hero/movie-hero.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../../../models/movie';
import { VideoService } from '../../../../core/services/video';
import { ReviewsService } from '../../../../core/services/reviews';
import { FavoritesService } from '../../../../core/services/favorites';
import { WatchlistsService } from '../../../../core/services/watchlists';
import { StarRating } from '../../../../components/star-rating/star-rating';

@Component({
  selector: 'app-movie-hero',
  standalone: true,
  imports: [CommonModule, StarRating],
  templateUrl: './movie-hero.html',
  styleUrls: ['./movie-hero.css'],
})
export class MovieHeroComponent {
  @Input() movie!: Movie;
  @Output() trailerRequested = new EventEmitter<void>();
  @Output() reviewRequested = new EventEmitter<void>();

  constructor(
    public favoritesService: FavoritesService,
    public videoService: VideoService,
    public reviewsService: ReviewsService,
    public watchlistsService: WatchlistsService
  ) {}

  // Helper methods
  toggleFavorite(): void {
    this.favoritesService.toggleFavorite(this.movie);
  }

  hasTrailer(): boolean {
    return this.videoService.hasTrailer(this.movie.id);
  }

  getUserReview(): any {
    return this.reviewsService.getReview(this.movie.id);
  }

  getRatingColor(rating: number): string {
    if (rating >= 9.0) return '#10b981';
    if (rating >= 8.0) return '#3b82f6';
    if (rating >= 7.0) return '#f59e0b';
    if (rating >= 6.0) return '#ef4444';
    return '#6b7280';
  }

  getRatingStars(rating: number): string {
    const stars = Math.round(rating / 2);
    const fullStars = '⭐'.repeat(Math.min(stars, 5));
    const emptyStars = '☆'.repeat(Math.max(0, 5 - stars));
    return fullStars + emptyStars;
  }

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  }

  addToWatchlist(watchlistId: string): void {
    this.watchlistsService.addMovieToWatchlist(watchlistId, this.movie.id);
  }

  removeFromWatchlist(watchlistId: string): void {
    this.watchlistsService.removeMovieFromWatchlist(watchlistId, this.movie.id);
  }
}
