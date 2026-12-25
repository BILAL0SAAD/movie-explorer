// components/user-review-section/user-review-section.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../../../models/movie';
import { ReviewsService } from '../../../../core/services/reviews';
import { StarRating } from '../../../../components/star-rating/star-rating';

@Component({
  selector: 'app-user-review-section',
  standalone: true,
  imports: [CommonModule, StarRating],
  templateUrl: './user-review-section.html',
  styleUrls: ['./user-review-section.css'],
})
export class UserReviewSectionComponent {
  @Input() movie!: Movie;
  @Output() editReviewRequested = new EventEmitter<void>();

  constructor(public reviewsService: ReviewsService) {}

  getUserReview(): any {
    return this.reviewsService.getReview(this.movie.id);
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  }

  onEditReview(): void {
    this.editReviewRequested.emit();
  }
}
