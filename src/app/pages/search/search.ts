import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../core/services/movie';
import { Movie } from '../../models/movie';
import { MovieList } from '../../components/movie-list/movie-list';
import { SearchBar } from '../../components/search-bar/search-bar';
import {
  MovieFilters,
  FilterOptions,
} from '../../components/movie-filters/movie-filters';
import { LoadingSpinner } from '../../components/loading-spinner/loading-spinner';
import { ErrorMessage } from '../../components/error-message/error-message';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [
    CommonModule,
    MovieList,
    SearchBar,
    MovieFilters,
    LoadingSpinner,
    ErrorMessage,
  ],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class SearchComponent implements OnInit {
  allMovies: Movie[] = [];
  filteredMovies: Movie[] = [];
  currentSearchQuery: string = '';
  currentFilters: FilterOptions | null = null;

  // Loading and error states
  loading = true;
  error = false;
  errorMessage = '';

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {
    try {
      this.loading = true;
      this.error = false;

      // Simulate loading delay for demo purposes
      setTimeout(() => {
        this.allMovies = this.movieService.getAllMovies();
        this.filteredMovies = this.allMovies;
        this.loading = false;
        console.log('Loaded movies:', this.allMovies.length);
      }, 1000);
    } catch (err) {
      this.loading = false;
      this.error = true;
      this.errorMessage = 'Failed to load movies. Please try again.';
    }
  }

  onRetryLoad(): void {
    this.loadMovies();
  }

  onGoHome(): void {
    window.location.href = '/search';
  }

  // Handle search results from SearchBar component
  onSearchResults(query: string): void {
    this.currentSearchQuery = query;
    this.applyFiltersAndSearch();
  }

  // Handle filter changes from MovieFilters component
  onFiltersChanged(filters: FilterOptions): void {
    this.currentFilters = filters;
    this.applyFiltersAndSearch();
  }

  // Apply both search and filters
  applyFiltersAndSearch(): void {
    let movies = this.allMovies;

    // Apply search query first
    if (this.currentSearchQuery.trim() !== '') {
      movies = this.movieService.searchMovies(this.currentSearchQuery);
    }

    // Apply filters if they exist
    if (this.currentFilters) {
      movies = this.applyFilters(movies, this.currentFilters);
    }

    this.filteredMovies = movies;
    console.log(
      'Filtered results:',
      this.filteredMovies.length,
      'movies found'
    );
  }

  // Apply filters to movie array
  applyFilters(movies: Movie[], filters: FilterOptions): Movie[] {
    let filtered = movies.filter((movie) => {
      // Genre filter
      if (filters.genre && !movie.genre.includes(filters.genre)) {
        return false;
      }

      // Rating filter
      if (
        movie.rating < filters.minRating ||
        movie.rating > filters.maxRating
      ) {
        return false;
      }

      // Year filter
      if (movie.year < filters.minYear || movie.year > filters.maxYear) {
        return false;
      }

      return true;
    });

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (filters.sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'rating':
          comparison = a.rating - b.rating;
          break;
        case 'year':
          comparison = a.year - b.year;
          break;
      }

      return filters.sortOrder === 'desc' ? -comparison : comparison;
    });

    return filtered;
  }

  // Get the title for the movie list
  getListTitle(): string {
    const hasSearch = this.currentSearchQuery.trim() !== '';
    const hasFilters =
      this.currentFilters &&
      (this.currentFilters.genre !== '' ||
        this.currentFilters.minRating > 0 ||
        this.currentFilters.maxRating < 10 ||
        this.currentFilters.minYear > 1990 ||
        this.currentFilters.maxYear < 2024);

    if (hasSearch && hasFilters) {
      return `Search & Filter Results (${this.filteredMovies.length})`;
    } else if (hasSearch) {
      return `Search Results for "${this.currentSearchQuery}" (${this.filteredMovies.length})`;
    } else if (hasFilters) {
      return `Filtered Movies (${this.filteredMovies.length})`;
    } else {
      return `All Movies (${this.filteredMovies.length})`;
    }
  }

  // Get filter summary for display
  getFilterSummary(): string {
    if (!this.currentFilters) return '';

    const parts = [];

    if (this.currentFilters.genre) {
      parts.push(`Genre: ${this.currentFilters.genre}`);
    }

    if (
      this.currentFilters.minRating > 0 ||
      this.currentFilters.maxRating < 10
    ) {
      parts.push(
        `Rating: ${this.currentFilters.minRating}-${this.currentFilters.maxRating}`
      );
    }

    if (
      this.currentFilters.minYear > 1990 ||
      this.currentFilters.maxYear < 2024
    ) {
      parts.push(
        `Year: ${this.currentFilters.minYear}-${this.currentFilters.maxYear}`
      );
    }

    parts.push(
      `Sorted by ${this.currentFilters.sortBy} (${this.currentFilters.sortOrder})`
    );

    return parts.join(' • ');
  }
}
