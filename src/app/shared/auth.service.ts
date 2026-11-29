import { Injectable, computed, inject, signal } from '@angular/core';
import { FirebaseError } from 'firebase/app';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';
import { environment } from '../../environments/environment';
import { FirebaseService } from './firebase.service';

/** Maps Firebase Auth errors to user-facing login messages. */
export function getAuthErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case 'auth/invalid-email':
        return 'Enter a valid email address.';
      case 'auth/user-disabled':
        return 'This account has been disabled in Firebase Authentication.';
      case 'auth/user-not-found':
        return 'No account found for this email. Add devyomie@gmail.com in Firebase Console → Authentication → Users.';
      case 'auth/wrong-password':
        return 'Incorrect password. Reset it in Firebase Console → Authentication → Users.';
      case 'auth/invalid-credential':
        return 'Invalid email or password. Verify the user exists and Email/Password sign-in is enabled in Firebase Console.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Wait a few minutes and try again.';
      case 'auth/network-request-failed':
        return 'Network error. Check your connection and try again.';
      default:
        return `Sign-in failed (${error.code}). Ensure Email/Password is enabled in Firebase Console → Authentication.`;
    }
  }

  if (error instanceof Error) {
    if (
      error.message === 'NOT_CONFIGURED' ||
      error.message === 'Firebase Auth is not configured.'
    ) {
      return 'Firebase Auth is not configured. Update environment files with valid credentials.';
    }
    return error.message;
  }

  return 'Sign-in failed. Please try again.';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private firebase = inject(FirebaseService);

  private readonly _user = signal<User | null>(null);
  private readonly _ready = signal(false);

  readonly user = this._user.asReadonly();
  readonly ready = this._ready.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);
  readonly isAdmin = computed(
    () => this._user()?.uid === environment.adminUid,
  );

  constructor() {
    const auth = this.firebase.ensureAuth();
    if (!auth) {
      this._ready.set(true);
      return;
    }

    onAuthStateChanged(auth, (user) => {
      this._user.set(user);
      this._ready.set(true);
    });
  }

  async login(email: string, password: string): Promise<void> {
    const auth = this.firebase.ensureAuth();
    if (!auth) {
      throw new Error('Firebase Auth is not configured.');
    }
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    this._user.set(credential.user);
  }

  async logout(): Promise<void> {
    const auth = this.firebase.ensureAuth();
    if (!auth) return;
    await signOut(auth);
  }
}
