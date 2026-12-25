// components/movie-info-section/movie-info-section.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../../../models/movie';
import { ReviewsService } from '../../../../core/services/reviews';

@Component({
  selector: 'app-movie-info-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-info-section.html',
  styleUrls: ['./movie-info-section.css'],
})
export class MovieInfoSectionComponent {
  @Input() movie!: Movie;

  constructor(public reviewsService: ReviewsService) {}

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  }

  getUserReview(): any {
    return this.reviewsService.getReview(this.movie.id);
  }
}
