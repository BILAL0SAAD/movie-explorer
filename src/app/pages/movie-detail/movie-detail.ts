// movie-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../core/services/movie';
import { VideoService } from '../../core/services/video';
import { ReviewsService } from '../../core/services/reviews';
import { Movie } from '../../models/movie';

// Import child components
import { MovieDetailHeaderComponent } from './components/movie-detail-header/movie-detail-header';
import { MovieHeroComponent } from './components/movie-hero/movie-hero';
import { UserReviewSectionComponent } from './components/user-review-section/user-review-section';
import { MovieInfoSectionComponent } from './components/movie-info-section/movie-info-section';
import { RelatedMoviesComponent } from './components/related-movies/related-movies';
import { VideoModal } from './components/video-modal/video-modal';
import { ReviewModal } from './components/review-modal/review-modal';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [
    CommonModule,
    MovieDetailHeaderComponent,
    MovieHeroComponent,
    UserReviewSectionComponent,
    MovieInfoSectionComponent,
    RelatedMoviesComponent,
    VideoModal,
    ReviewModal,
  ],
  templateUrl: './movie-detail.html',
  styleUrls: ['./movie-detail.css'],
})
export class MovieDetailComponent implements OnInit {
  movie: Movie | null = null;
  loading = true;
  error = false;
  relatedMovies: Movie[] = [];

  // Modal states
  showVideoModal = false;
  showReviewModal = false;
  videoUrl = '';
  videoTitle = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
    private videoService: VideoService,
    private reviewsService: ReviewsService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const movieId = +params['id'];
      this.loadMovie(movieId);
    });
  }

  loadMovie(id: number): void {
    try {
      this.loading = true;
      this.error = false;

      setTimeout(() => {
        this.movie = this.movieService.getMovieById(id) ?? null;

        if (this.movie) {
          this.loading = false;
          this.loadRelatedMovies();
        } else {
          this.loading = false;
          this.error = true;
        }
      }, 500);
    } catch (err) {
      this.loading = false;
      this.error = true;
    }
  }

  loadRelatedMovies(): void {
    if (!this.movie) return;

    const allMovies = this.movieService.getAllMovies();
    this.relatedMovies = allMovies
      .filter(
        (m) =>
          m.id !== this.movie!.id &&
          m.genre.some((g) => this.movie!.genre.includes(g))
      )
      .slice(0, 4);
  }

  // Video/Trailer functionality
  playTrailer(): void {
    if (!this.movie) return;

    const trailer = this.videoService.getTrailer(this.movie.id);
    if (trailer) {
      this.videoUrl = this.videoService.getYouTubeEmbedUrl(trailer.youtubeId);
      this.videoTitle = trailer.title;
      this.showVideoModal = true;
    } else {
      alert('No trailer available for this movie');
    }
  }

  closeVideoModal(): void {
    this.showVideoModal = false;
    this.videoUrl = '';
    this.videoTitle = '';
  }

  // Review functionality
  openReviewModal(): void {
    this.showReviewModal = true;
  }

  closeReviewModal(): void {
    this.showReviewModal = false;
  }

  onReviewSubmitted(reviewData: {
    rating: number;
    comment: string;
    tags: string[];
  }): void {
    if (this.movie) {
      this.reviewsService.addReview(
        this.movie.id,
        reviewData.rating,
        reviewData.comment,
        reviewData.tags
      );
    }
  }

  // Helper methods
  goBack(): void {
    this.router.navigate(['/search']);
  }

  getUserReview(): any {
    return this.movie ? this.reviewsService.getReview(this.movie.id) : null;
  }
}
