export interface UserReview {
  id: string;
  movieId: number;
  rating: number; // 1-5 stars
  comment: string;
  dateAdded: Date;
  helpful: number; // How many people found it helpful
  tags: string[]; // User-defined tags like 'must-watch', 'overrated'
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: { [key: number]: number }; // 1: 5, 2: 3, etc.
}
