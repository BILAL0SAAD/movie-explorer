import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(public authService: AuthService) {}

  async onLogin(): Promise<void> {
    if (!this.email || !this.password) {
      this.error = 'Please fill in all fields';
      return;
    }

    try {
      this.error = '';
      await this.authService.login(this.email, this.password);
    } catch (error: any) {
      this.error = error.message;
    }
  }

  onContinueAsGuest(): void {
    this.error = '';
    this.authService.continueAsGuest();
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
