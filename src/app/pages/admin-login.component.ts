import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, getAuthErrorMessage } from '../shared/auth.service';
import { environment } from '../../environments/environment';
import { COMPANY } from '../shared/site-data';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="admin-login">
      <div class="admin-login__bg"></div>
      <div class="admin-login__card">
        <div class="admin-login__brand">
          <span class="logo-frame logo-frame--pill logo-frame--centered">
            <img
              src="/images/upstack-logo.png"
              alt="Upstack Kenya Limited logo"
              class="logo-mark logo-mark--admin-login"
              width="200"
              height="68"
              decoding="async"
            />
          </span>
          <p class="admin-login__tagline">Admin Portal · {{ company.name }}</p>
        </div>

        <div class="admin-login__header">
          <span class="eyebrow">Admin Portal</span>
          <h1>Sign in to dashboard</h1>
          <p>Manage contact requests and website activity.</p>
        </div>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
          <label class="field">
            <span>Email</span>
            <input type="email" formControlName="email" autocomplete="username" placeholder="admin@upstack.co.ke" />
          </label>

          <label class="field">
            <span>Password</span>
            <input
              type="password"
              formControlName="password"
              autocomplete="current-password"
              placeholder="••••••••"
            />
          </label>

          @if (error()) {
            <p class="error" role="alert">{{ error() }}</p>
          }

          <button class="btn btn-primary admin-login__submit" type="submit" [disabled]="loading() || form.invalid">
            @if (loading()) {
              Signing in…
            } @else {
              Sign In
            }
          </button>
        </form>

        <p class="admin-login__hint">Access via direct URL only — not linked from the public site.</p>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100vh;
    }

    .admin-login {
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 32px 20px;
      position: relative;
      overflow: hidden;
    }

    .admin-login__bg {
      position: absolute;
      inset: 0;
      background: var(--grad-navy);
      z-index: 0;
    }

    .admin-login__bg::after {
      content: '';
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 15% 20%, rgba(27, 117, 188, 0.35), transparent 45%),
        radial-gradient(circle at 85% 80%, rgba(57, 181, 74, 0.25), transparent 40%);
    }

    .admin-login__card {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 440px;
      background: rgba(255, 255, 255, 0.98);
      border-radius: var(--radius-lg);
      padding: 40px 36px;
      box-shadow: var(--shadow-lg);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .admin-login__brand {
      text-align: center;
      margin-bottom: 28px;
    }

    .admin-login__tagline {
      margin-top: 10px;
      font-size: 0.78rem;
      color: var(--gray-500);
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .admin-login__header {
      margin-bottom: 28px;
    }

    .admin-login__header h1 {
      font-size: 1.55rem;
      margin: 8px 0 10px;
    }

    .admin-login__header p {
      color: var(--gray-500);
      font-size: 0.95rem;
    }

    form {
      display: grid;
      gap: 18px;
    }

    .field {
      display: grid;
      gap: 8px;
    }

    .field span {
      font-family: 'Sora', sans-serif;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--navy);
    }

    .field input {
      width: 100%;
      padding: 14px 16px;
      border: 1px solid var(--gray-200);
      border-radius: 12px;
      font-size: 0.96rem;
      transition: border-color 0.2s, box-shadow 0.2s;
    }

    .field input:focus {
      outline: none;
      border-color: var(--blue);
      box-shadow: 0 0 0 3px rgba(27, 117, 188, 0.15);
    }

    .error {
      color: #c0392b;
      font-size: 0.88rem;
      padding: 10px 14px;
      background: #fdecea;
      border-radius: 10px;
    }

    .admin-login__submit {
      width: 100%;
      margin-top: 4px;
    }

    .admin-login__submit:disabled {
      opacity: 0.65;
      cursor: not-allowed;
      transform: none;
    }

    .admin-login__hint {
      margin-top: 24px;
      text-align: center;
      font-size: 0.78rem;
      color: var(--gray-400);
    }
  `,
})
export class AdminLoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  readonly company = COMPANY;
  readonly loading = signal(false);
  readonly error = signal('');

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor() {
    effect(() => {
      if (this.auth.ready() && this.auth.isAdmin()) {
        void this.router.navigate(['/admin/dashboard']);
      }
    });
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    this.error.set('');

    const { email, password } = this.form.getRawValue();

    try {
      await this.auth.login(email, password);
      if (!this.auth.isAdmin()) {
        await this.auth.logout();
        this.error.set(
          `This account is not authorized for admin access. Expected admin UID ${environment.adminUid}. ` +
            'In Firebase Console → Authentication, confirm the signed-in user UID matches adminUid in environment files, or update adminUid to match.',
        );
        return;
      }
      await this.router.navigate(['/admin/dashboard']);
    } catch (err) {
      this.error.set(getAuthErrorMessage(err));
    } finally {
      this.loading.set(false);
    }
  }
}
