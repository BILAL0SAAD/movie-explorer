// components/movie-hero/movie-hero.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../../../models/movie';
import { VideoService } from '../../../../core/services/video';
import { ReviewsService } from '../../../../core/services/reviews';
import { FavoritesService } from '../../../../core/services/favorites';
import { WatchlistsService } from '../../../../core/services/watchlists';
import { StarRating } from '../../../../components/star-rating/star-rating';

import { IconComponent } from '../../../../shared/icon';

@Component({
  selector: 'app-movie-hero',
  standalone: true,
  imports: [CommonModule, StarRating, IconComponent],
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

  /** Keep the hero intact when the poster host is unreachable. */
  onPosterError(event: Event): void {
    const img = event.target as HTMLImageElement;
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">` +
      `<rect width="300" height="450" fill="#161b26"/>` +
      `<g opacity="0.3" fill="none" stroke="#8a93a6" stroke-width="2">` +
      `<rect x="108" y="190" width="84" height="64" rx="7"/>` +
      `<path d="M108 212h84M108 232h84M126 190v64M174 190v64"/></g></svg>`;
    img.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }
}
