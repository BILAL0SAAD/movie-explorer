import { Injectable, signal, computed, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  // Signal for current theme
  private themeMode = signal<'light' | 'dark'>('light');

  // Computed signals for easy access
  isDarkMode = computed(() => this.themeMode() === 'dark');
  currentTheme = computed(() => this.themeMode());

  constructor() {
    // Load saved theme from localStorage
    this.loadThemeFromStorage();

    // Apply theme changes to document
    effect(() => {
      this.applyTheme(this.themeMode());
      this.saveThemeToStorage(this.themeMode());
    });

    // Listen for system theme changes
    this.listenForSystemThemeChanges();
  }

  // Toggle between light and dark mode
  toggleTheme(): void {
    const newTheme = this.themeMode() === 'light' ? 'dark' : 'light';
    this.themeMode.set(newTheme);
  }

  // Set specific theme
  setTheme(theme: 'light' | 'dark'): void {
    this.themeMode.set(theme);
  }

  // Set theme based on system preference
  setSystemTheme(): void {
    const systemPrefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches;
    this.themeMode.set(systemPrefersDark ? 'dark' : 'light');
  }

  // Apply theme to document
  private applyTheme(theme: 'light' | 'dark'): void {
    document.documentElement.setAttribute('data-theme', theme);

    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        theme === 'dark' ? '#1f2937' : '#ffffff'
      );
    }

    console.log(`Theme changed to: ${theme}`);
  }

  // Add this method to force theme update
  forceThemeUpdate(): void {
    const currentTheme = this.themeMode();
    this.applyTheme(currentTheme);
    console.log('Force updated theme to:', currentTheme);
  }

  // Save theme to localStorage
  private saveThemeToStorage(theme: 'light' | 'dark'): void {
    try {
      localStorage.setItem('movie-explorer-theme', theme);
    } catch (error) {
      console.warn('Could not save theme to localStorage:', error);
    }
  }

  // Load theme from localStorage
  private loadThemeFromStorage(): void {
    try {
      const savedTheme = localStorage.getItem('movie-explorer-theme') as
        | 'light'
        | 'dark'
        | null;
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
        this.themeMode.set(savedTheme);
      } else {
        // Use system preference if no saved theme
        this.setSystemTheme();
      }
    } catch (error) {
      console.warn('Could not load theme from localStorage:', error);
      this.setSystemTheme();
    }
  }

  // Listen for system theme changes
  private listenForSystemThemeChanges(): void {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addListener(() => {
        // Only update if user hasn't set a manual preference
        const savedTheme = localStorage.getItem('movie-explorer-theme');
        if (!savedTheme) {
          this.setSystemTheme();
        }
      });
    }
  }
}
