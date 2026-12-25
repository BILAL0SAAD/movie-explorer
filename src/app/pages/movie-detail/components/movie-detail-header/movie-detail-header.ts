// components/movie-detail-header/movie-detail-header.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-movie-detail-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-detail-header.html',
  styleUrls: ['./movie-detail-header.css'],
})
export class MovieDetailHeaderComponent {
  @Input() movieTitle = '';
  @Output() backClicked = new EventEmitter<void>();

  onBackClick(): void {
    this.backClicked.emit();
  }
}
