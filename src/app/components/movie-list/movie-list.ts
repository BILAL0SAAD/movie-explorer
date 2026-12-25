import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';
import { MovieCardComponent } from '../movie-card/movie-card';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, MovieCardComponent],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList {
  @Input() movies: Movie[] = [];
  @Input() title: string = 'Movies';

  // TrackBy function for better performance with *ngFor
  trackByMovieId(index: number, movie: Movie): number {
    return movie.id;
  }
}
