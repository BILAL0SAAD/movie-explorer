import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';
import { FavoritesService } from '../../core/services/favorites';
import { Router } from '@angular/router';
import { IconComponent } from '../../shared/icon';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule, IconComponent],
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
    // Render the fallback locally. An external placeholder service is one more
    // thing that can be blocked, rate-limited or shut down.
    event.target.src = this.buildPlaceholder(this.movie.title);
  }

  /** A self-contained 2:3 poster placeholder as an inline SVG data URI. */
  private buildPlaceholder(title: string): string {
    const safe = title
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Wrap the title onto at most three lines of ~16 characters.
    const words = safe.split(' ');
    const lines: string[] = [];
    let line = '';
    for (const word of words) {
      if ((line + ' ' + word).trim().length > 16 && line) {
        lines.push(line.trim());
        line = word;
      } else {
        line = (line + ' ' + word).trim();
      }
      if (lines.length === 3) break;
    }
    if (line && lines.length < 3) lines.push(line);

    const startY = 225 - (lines.length - 1) * 13;
    const text = lines
      .map(
        (l, i) =>
          `<text x="150" y="${startY + i * 26}" text-anchor="middle" ` +
          `font-family="Inter, system-ui, sans-serif" font-size="19" ` +
          `font-weight="600" fill="#cfd6e3">${l}</text>`
      )
      .join('');

    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">` +
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0%" stop-color="#1c2331"/><stop offset="100%" stop-color="#0e121b"/>` +
      `</linearGradient></defs>` +
      `<rect width="300" height="450" fill="url(#g)"/>` +
      `<g opacity="0.22" fill="none" stroke="#8a93a6" stroke-width="2">` +
      `<rect x="108" y="128" width="84" height="64" rx="7"/>` +
      `<path d="M108 150h84M108 170h84M126 128v64M174 128v64"/>` +
      `</g>` +
      text +
      `<text x="150" y="330" text-anchor="middle" font-family="Inter, system-ui, sans-serif" ` +
      `font-size="12" letter-spacing="1.4" fill="#5c6678">POSTER UNAVAILABLE</text>` +
      `</svg>`;

    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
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
