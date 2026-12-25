import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent {
  email = '';
  password = '';
  confirmPassword = '';
  displayName = '';
  error = '';

  constructor(public authService: AuthService) {}

  async onRegister(): Promise<void> {
    if (!this.email || !this.password || !this.displayName) {
      this.error = 'Please fill in all fields';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    if (this.password.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return;
    }

    try {
      this.error = '';
      await this.authService.register(
        this.email,
        this.password,
        this.displayName
      );
    } catch (error: any) {
      this.error = error.message;
    }
  }

  async onGoogleLogin(): Promise<void> {
    try {
      this.error = '';
      await this.authService.loginWithGoogle();
    } catch (error: any) {
      this.error = error.message;
    }
  }
}
