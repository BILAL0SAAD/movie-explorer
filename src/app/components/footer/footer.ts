import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  currentYear = new Date().getFullYear();

  // Add this method that was missing!
  getAngularVersion(): string {
    return '20';
  }

  // Sample footer links (you can customize these)
  footerLinks = {
    about: [
      { name: 'About Us', url: '#' },
      { name: 'Contact', url: '#' },
      { name: 'Privacy Policy', url: '#' },
      { name: 'Terms of Service', url: '#' },
    ],
    features: [
      { name: 'Movie Search', url: '/search' },
      { name: 'Favorites', url: '/favorites' },
      { name: 'Top Rated', url: '#' },
      { name: 'New Releases', url: '#' },
    ],
    social: [
      { name: 'GitHub', url: '#', icon: '🐙' },
      { name: 'Twitter', url: '#', icon: '🐦' },
      { name: 'LinkedIn', url: '#', icon: '💼' },
      { name: 'Email', url: 'mailto:hello@movieexplorer.com', icon: '📧' },
    ],
  };
}
