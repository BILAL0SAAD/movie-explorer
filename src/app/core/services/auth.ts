import { Injectable, signal, computed } from '@angular/core';
import {
  Auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from '@angular/fire/auth';
import { Router } from '@angular/router';

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

const GUEST_KEY = 'movie-explorer:guest';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Signals for reactive auth state
  private currentUser = signal<AppUser | null>(null);
  private guest = signal<boolean>(
    typeof localStorage !== 'undefined' && localStorage.getItem(GUEST_KEY) === '1'
  );
  private loading = signal(false);
  private authInitialized = signal(false); // Add this - tracks if Firebase auth has finished checking

  // Computed signals
  user = computed(() => this.currentUser());
  isAuthenticated = computed(() => this.currentUser() !== null);
  /** Browsing without an account. */
  isGuest = computed(() => this.guest());
  /** Signed in, or browsing as a guest — what the route guard checks. */
  hasAccess = computed(() => this.currentUser() !== null || this.guest());
  isLoading = computed(() => this.loading());
  isAuthInitialized = computed(() => this.authInitialized()); // Add this

  constructor(private auth: Auth, private router: Router) {
    // Listen for auth state changes
    onAuthStateChanged(this.auth, (user) => {
      console.log('Auth state changed:', user ? 'User logged in' : 'No user');

      if (user) {
        this.setGuest(false);
        this.currentUser.set({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
        });
      } else {
        this.currentUser.set(null);
      }

      // Mark auth as initialized
      this.authInitialized.set(true);
      this.loading.set(false);
    });
  }

  // Wait for auth to initialize
  async waitForAuthInit(): Promise<void> {
    return new Promise((resolve) => {
      if (this.authInitialized()) {
        resolve();
      } else {
        // Wait for auth to initialize
        const unsubscribe = this.auth.onAuthStateChanged(() => {
          if (this.authInitialized()) {
            unsubscribe();
            resolve();
          }
        });
      }
    });
  }

  // Email/Password Registration
  async register(
    email: string,
    password: string,
    displayName: string
  ): Promise<void> {
    try {
      this.loading.set(true);
      const credential = await createUserWithEmailAndPassword(
        this.auth,
        email,
        password
      );

      // Update user profile with display name
      await updateProfile(credential.user, { displayName });

      console.log('User registered successfully');
      this.router.navigate(['/search']);
    } catch (error: any) {
      console.error('Registration error:', error.message);
      throw new Error(this.getErrorMessage(error.code));
    } finally {
      this.loading.set(false);
    }
  }

  // Email/Password Login
  async login(email: string, password: string): Promise<void> {
    try {
      this.loading.set(true);
      await signInWithEmailAndPassword(this.auth, email, password);
      console.log('User logged in successfully');
      this.router.navigate(['/search']);
    } catch (error: any) {
      console.error('Login error:', error.message);
      throw new Error(this.getErrorMessage(error.code));
    } finally {
      this.loading.set(false);
    }
  }

  // Google Sign-In
  async loginWithGoogle(): Promise<void> {
    try {
      this.loading.set(true);
      const provider = new GoogleAuthProvider();
      await signInWithPopup(this.auth, provider);
      console.log('Google login successful');
      this.router.navigate(['/search']);
    } catch (error: any) {
      console.error('Google login error:', error.message);
      throw new Error(this.getErrorMessage(error.code));
    } finally {
      this.loading.set(false);
    }
  }

  /** Enter the app without an account. Favourites are kept on this device only. */
  continueAsGuest(): void {
    this.setGuest(true);
    this.router.navigate(['/search']);
  }

  private setGuest(value: boolean): void {
    this.guest.set(value);
    try {
      if (value) {
        localStorage.setItem(GUEST_KEY, '1');
      } else {
        localStorage.removeItem(GUEST_KEY);
      }
    } catch {
      // storage unavailable (private mode) - guest state stays in memory
    }
  }

  // Logout
  async logout(): Promise<void> {
    try {
      this.setGuest(false);
      await signOut(this.auth);
      this.router.navigate(['/login']);
      console.log('User logged out');
    } catch (error: any) {
      console.error('Logout error:', error.message);
    }
  }

  // Get user display info
  getUserDisplayName(): string {
    if (this.guest()) return 'Guest';
    const user = this.currentUser();
    return user?.displayName || user?.email?.split('@')[0] || 'User';
  }

  getUserInitials(): string {
    const displayName = this.getUserDisplayName();
    return displayName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  // Convert Firebase error codes to user-friendly messages
  private getErrorMessage(errorCode: string): string {
    switch (errorCode) {
      case 'auth/user-not-found':
        return 'No account found with this email address.';
      case 'auth/wrong-password':
        return 'Incorrect password.';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/popup-closed-by-user':
        return 'Sign-in popup was closed before completing.';
      default:
        return 'An error occurred. Please try again.';
    }
  }
}
