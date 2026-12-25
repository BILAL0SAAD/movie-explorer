import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IconComponent } from '../../shared/icon';
import { MovieService } from '../../core/services/movie';

export interface FilterOptions {
  genre: string;
  minRating: number;
  maxRating: number;
  minYear: number;
  maxYear: number;
  sortBy: 'title' | 'rating' | 'year';
  sortOrder: 'asc' | 'desc';
}

@Component({
  selector: 'app-movie-filters',
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent],
  templateUrl: './movie-filters.html',
  styleUrl: './movie-filters.css',
})
export class MovieFilters implements OnInit {
  @Output() filtersChanged = new EventEmitter<FilterOptions>();

  // Filter options
  filters: FilterOptions = {
    genre: '',
    minRating: 0,
    maxRating: 10,
    minYear: 1990,
    maxYear: 2024,
    sortBy: 'rating',
    sortOrder: 'desc',
  };

  // Available options
  genres: string[] = [];
  isCollapsed = false;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.genres = this.movieService.getAllGenres();
    this.onFiltersChange(); // Emit initial filters
  }

  onFiltersChange(): void {
    this.filtersChanged.emit({ ...this.filters });
  }

  resetFilters(): void {
    this.filters = {
      genre: '',
      minRating: 0,
      maxRating: 10,
      minYear: 1990,
      maxYear: 2024,
      sortBy: 'rating',
      sortOrder: 'desc',
    };
    this.onFiltersChange();
  }

  toggleCollapse(): void {
    this.isCollapsed = !this.isCollapsed;
  }
}
