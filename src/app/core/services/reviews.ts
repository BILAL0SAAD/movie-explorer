import { Injectable, signal, computed, effect } from '@angular/core';
import { UserReview, ReviewStats } from '../../models/review';

@Injectable({
  providedIn: 'root',
})
export class ReviewsService {
  // Signal to store all reviews
  private reviews = signal<UserReview[]>([]);

  // Computed signal for review stats
  reviewStats = computed(() => this.calculateStats());

  constructor() {
    // Load reviews from localStorage
    this.loadReviewsFromStorage();

    // Save reviews whenever they change
    effect(() => {
      const reviewsData = this.reviews();
      this.saveReviewsToStorage(reviewsData);
    });
  }

  // Add or update a review
  addReview(
    movieId: number,
    rating: number,
    comment: string,
    tags: string[] = []
  ): void {
    const existingReviewIndex = this.reviews().findIndex(
      (r) => r.movieId === movieId
    );
    const newReview: UserReview = {
      id:
        existingReviewIndex >= 0
          ? this.reviews()[existingReviewIndex].id
          : this.generateId(),
      movieId,
      rating,
      comment,
      dateAdded: new Date(),
      helpful:
        existingReviewIndex >= 0
          ? this.reviews()[existingReviewIndex].helpful
          : 0,
      tags,
    };

    if (existingReviewIndex >= 0) {
      // Update existing review
      const updatedReviews = [...this.reviews()];
      updatedReviews[existingReviewIndex] = newReview;
      this.reviews.set(updatedReviews);
    } else {
      // Add new review
      this.reviews.set([...this.reviews(), newReview]);
    }

    console.log(
      `Review ${
        existingReviewIndex >= 0 ? 'updated' : 'added'
      } for movie ${movieId}`
    );
  }

  // Get review for specific movie
  getReview(movieId: number): UserReview | null {
    return this.reviews().find((r) => r.movieId === movieId) || null;
  }

  // Get all reviews
  getAllReviews(): UserReview[] {
    return this.reviews();
  }

  // Delete a review
  deleteReview(movieId: number): void {
    const updatedReviews = this.reviews().filter((r) => r.movieId !== movieId);
    this.reviews.set(updatedReviews);
    console.log(`Review deleted for movie ${movieId}`);
  }

  // Get reviews by rating
  getReviewsByRating(rating: number): UserReview[] {
    return this.reviews().filter((r) => r.rating === rating);
  }

  // Get recent reviews
  getRecentReviews(limit: number = 5): UserReview[] {
    return this.reviews()
      .sort(
        (a, b) =>
          new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
      )
      .slice(0, limit);
  }

  // Mark review as helpful
  markHelpful(reviewId: string): void {
    const updatedReviews = this.reviews().map((review) =>
      review.id === reviewId
        ? { ...review, helpful: review.helpful + 1 }
        : review
    );
    this.reviews.set(updatedReviews);
  }

  // Get average rating for movie
  getMovieRating(movieId: number): number {
    const review = this.getReview(movieId);
    return review ? review.rating : 0;
  }

  // Calculate overall stats
  private calculateStats(): ReviewStats {
    const reviews = this.reviews();
    if (reviews.length === 0) {
      return {
        averageRating: 0,
        totalReviews: 0,
        ratingDistribution: {},
      };
    }

    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = totalRating / reviews.length;

    const ratingDistribution: { [key: number]: number } = {};
    reviews.forEach((review) => {
      ratingDistribution[review.rating] =
        (ratingDistribution[review.rating] || 0) + 1;
    });

    return {
      averageRating: Math.round(averageRating * 10) / 10, // Round to 1 decimal
      totalReviews: reviews.length,
      ratingDistribution,
    };
  }

  // Generate unique ID
  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  // Save to localStorage
  private saveReviewsToStorage(reviews: UserReview[]): void {
    try {
      localStorage.setItem('movie-reviews', JSON.stringify(reviews));
    } catch (error) {
      console.warn('Could not save reviews to localStorage:', error);
    }
  }

  // Load from localStorage
  private loadReviewsFromStorage(): void {
    try {
      const stored = localStorage.getItem('movie-reviews');
      if (stored) {
        const reviews = JSON.parse(stored) as UserReview[];
        // Convert date strings back to Date objects
        const processedReviews = reviews.map((review) => ({
          ...review,
          dateAdded: new Date(review.dateAdded),
        }));
        this.reviews.set(processedReviews);
        console.log(
          'Loaded reviews from localStorage:',
          processedReviews.length
        );
      }
    } catch (error) {
      console.warn('Could not load reviews from localStorage:', error);
    }
  }

  // Clear all reviews
  clearAllReviews(): void {
    this.reviews.set([]);
    console.log('All reviews cleared');
  }
}
