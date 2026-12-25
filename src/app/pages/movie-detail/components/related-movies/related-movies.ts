// components/related-movies/related-movies.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Movie } from '../../../../models/movie';

@Component({
  selector: 'app-related-movies',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './related-movies.html',
  styleUrls: ['./related-movies.css'],
})
export class RelatedMoviesComponent {
  @Input() relatedMovies: Movie[] = [];
}
