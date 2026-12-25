import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FavoritesService } from '../../core/services/favorites';
import { AuthService } from '../../core/services/auth';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

import { IconComponent } from '../../shared/icon';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, ThemeToggle, IconComponent],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isMobileMenuOpen = false;
  showProfileDropdown = false;

  constructor(
    public favoritesService: FavoritesService,
    public authService: AuthService
  ) {}

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  toggleProfileDropdown(): void {
    this.showProfileDropdown = !this.showProfileDropdown;
  }

  async logout(): Promise<void> {
    await this.authService.logout();
    this.showProfileDropdown = false;
  }
}
