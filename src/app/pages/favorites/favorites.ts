import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../core/services/movie';
import { FavoritesService } from '../../core/services/favorites';
import { Movie } from '../../models/movie';
import { MovieList } from '../../components/movie-list/movie-list';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, MovieList, RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class FavoritesComponent implements OnInit {
  allMovies: Movie[] = [];
  favoriteMovies: Movie[] = [];

  constructor(
    private movieService: MovieService,
    public favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.allMovies = this.movieService.getAllMovies();
    this.updateFavoriteMovies();
  }

  // Update favorite movies list
  updateFavoriteMovies(): void {
    this.favoriteMovies = this.favoritesService.getFavoriteMovies(
      this.allMovies
    );
  }

  // Clear all favorites
  onClearAllFavorites(): void {
    if (confirm('Are you sure you want to remove all movies from favorites?')) {
      this.favoritesService.clearAllFavorites();
      this.updateFavoriteMovies();
    }
  }
}
