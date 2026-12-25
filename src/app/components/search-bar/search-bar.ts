import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IconComponent } from '../../shared/icon';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent], // Add FormsModule for ngModel
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  searchQuery: string = ''; // This holds the search input value

  // Output to send search results to parent component
  @Output() searchResults = new EventEmitter<string>();

  // Output to send search statistics
  @Output() searchStats = new EventEmitter<{ query: string; count: number }>();

  // Method called when user types in search box
  onSearchChange(): void {
    console.log('Search query changed:', this.searchQuery);

    // Emit the search query to parent component
    this.searchResults.emit(this.searchQuery);
  }

  // Method to clear the search
  clearSearch(): void {
    this.searchQuery = '';
    this.searchResults.emit('');
    console.log('Search cleared');
  }

  // Method called when user presses Enter
  onSearchSubmit(event: Event): void {
    event.preventDefault();
    console.log('Search submitted:', this.searchQuery);
    this.onSearchChange(); // Trigger search
  }
}
