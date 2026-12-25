import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StarRating } from '../../../../components/star-rating/star-rating'; // ✅ Correct path
import { Movie } from '../../../../models/movie';
import { UserReview } from '../../../../models/review';

@Component({
  selector: 'app-review-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, StarRating],
  templateUrl: './review-modal.html',
  styleUrl: './review-modal.css',
})
export class ReviewModal implements OnInit {
  @Input() isOpen = false;
  @Input() movie: Movie | null = null;
  @Input() existingReview: UserReview | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() reviewSubmitted = new EventEmitter<{
    rating: number;
    comment: string;
    tags: string[];
  }>();

  rating = 0;
  comment = '';
  tags: string[] = [];
  availableTags = [
    'Must Watch',
    'Overrated',
    'Underrated',
    'Great Acting',
    'Amazing Visuals',
    'Disappointing',
    'Rewatchable',
    'Boring',
    'Emotional',
    'Action-Packed',
    'Thought-Provoking',
    'Fun',
  ];

  ngOnInit(): void {
    if (this.existingReview) {
      this.rating = this.existingReview.rating;
      this.comment = this.existingReview.comment;
      this.tags = [...this.existingReview.tags];
    }
  }

  onClose(): void {
    this.close.emit();
    this.resetForm();
  }

  onSubmit(): void {
    if (this.rating === 0) {
      alert('Please select a rating');
      return;
    }

    this.reviewSubmitted.emit({
      rating: this.rating,
      comment: this.comment.trim(),
      tags: this.tags,
    });

    this.onClose();
  }

  onRatingChange(newRating: number): void {
    this.rating = newRating;
  }

  toggleTag(tag: string): void {
    const index = this.tags.indexOf(tag);
    if (index >= 0) {
      this.tags.splice(index, 1);
    } else {
      this.tags.push(tag);
    }
  }

  isTagSelected(tag: string): boolean {
    return this.tags.includes(tag);
  }

  private resetForm(): void {
    this.rating = 0;
    this.comment = '';
    this.tags = [];
  }

  onBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }
}
