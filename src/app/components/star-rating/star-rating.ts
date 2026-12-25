import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.css',
})
export class StarRating implements OnInit {
  @Input() rating: number = 0;
  @Input() maxStars: number = 5;
  @Input() readonly: boolean = false;
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Input() showNumber: boolean = true;
  @Output() ratingChange = new EventEmitter<number>();

  stars: boolean[] = [];
  hoveredRating: number = 0;

  ngOnInit(): void {
    this.updateStars();
  }

  ngOnChanges(): void {
    this.updateStars();
  }

  updateStars(): void {
    this.stars = Array(this.maxStars)
      .fill(false)
      .map((_, index) => index < this.rating);
  }

  onStarClick(starIndex: number): void {
    if (this.readonly) return;

    const newRating = starIndex + 1;
    this.rating = newRating;
    this.ratingChange.emit(newRating);
    this.updateStars();
  }

  onStarHover(starIndex: number): void {
    if (this.readonly) return;
    this.hoveredRating = starIndex + 1;
  }

  onMouseLeave(): void {
    if (this.readonly) return;
    this.hoveredRating = 0;
  }

  getStarClass(starIndex: number): string {
    const baseClass = 'star';
    const isActive =
      this.hoveredRating > 0
        ? starIndex < this.hoveredRating
        : starIndex < this.rating;

    return `${baseClass} ${isActive ? 'active' : ''} ${this.size} ${
      this.readonly ? 'readonly' : 'interactive'
    }`;
  }

  getRatingText(): string {
    if (this.rating === 0) return 'No rating';
    return `${this.rating} out of ${this.maxStars} stars`;
  }
}
