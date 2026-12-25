import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';
import { FavoritesService } from '../../core/services/favorites';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCardComponent {
  @Input() movie!: Movie;
  imageLoading = true;

  constructor(
    public favoritesService: FavoritesService,
    private router: Router
  ) {}

  // Image loading handlers
  onImageLoad(): void {
    this.imageLoading = false;
  }

  onImageError(event: any): void {
    this.imageLoading = false;
    // Fallback to a placeholder
    event.target.src = `https://via.placeholder.com/300x450/374151/ffffff?text=${encodeURIComponent(
      this.movie.title
    )}`;
  }

  // Get rating color based on score
  getRatingColor(rating: number): string {
    if (rating >= 9.0) return 'var(--success-color)'; // Use theme variable
    if (rating >= 8.0) return 'var(--primary-color)'; // Use theme variable
    if (rating >= 7.0) return 'var(--warning-color)'; // Use theme variable
    if (rating >= 6.0) return 'var(--error-color)'; // Use theme variable
    return 'var(--text-tertiary)'; // Use theme variable
  }

  // Convert rating to stars
  getRatingStars(rating: number): string {
    const stars = Math.round(rating / 2); // Convert 10-point to 5-star
    return '⭐'.repeat(Math.min(stars, 5));
  }

  // Format duration nicely
  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    return `${hours}h ${mins}m`;
  }

  // Get first 2 genres
  getGenresText(genres: string[]): string {
    return genres.slice(0, 2).join(' • ');
  }

  // Get first 2 cast members
  getCastPreview(cast: string[]): string {
    return cast.slice(0, 2).join(', ');
  }

  // Toggle favorite with animation
  onToggleFavorite(event: Event): void {
    event.stopPropagation();
    this.favoritesService.toggleFavorite(this.movie);

    // Add a little animation feedback
    const button = event.target as HTMLElement;
    button.style.transform = 'scale(0.8)';
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 150);
  }

  // Get heart icon
  getHeartIcon(): string {
    return this.favoritesService.isFavorite(this.movie.id) ? '❤️' : '🤍';
  }

  // Accessibility label
  getHeartAriaLabel(): string {
    const isFav = this.favoritesService.isFavorite(this.movie.id);
    return isFav
      ? `Remove ${this.movie.title} from favorites`
      : `Add ${this.movie.title} to favorites`;
  }

  // Navigation method
  navigateToDetail(): void {
    this.router.navigate(['/movie', this.movie.id]);
  }

  // Accessibility keyboard handlers
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.navigateToDetail();
    }
  }

  onHeartKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onToggleFavorite(event);
    }
  }
}
