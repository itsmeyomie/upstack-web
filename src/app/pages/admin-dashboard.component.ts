import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../shared/auth.service';
import { ContactRecord, FirebaseService, PageViewRecord } from '../shared/firebase.service';
import { COMPANY, SERVICES } from '../shared/site-data';

interface ServiceInterest {
  service: string;
  views: number;
  contacts: number;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [DatePipe, FormsModule],
  template: `
    <div class="admin">
      <header class="admin-header">
        <div class="admin-header__inner">
          <div class="admin-header__brand">
            <span class="logo-frame logo-frame--pill">
              <img
                src="/images/upstack-logo.png"
                alt="Upstack Kenya Limited logo"
                class="logo-mark logo-mark--admin-header"
                width="150"
                height="44"
                decoding="async"
              />
            </span>
            <span class="brand-sub">Admin Dashboard</span>
          </div>
          <div class="admin-header__actions">
            <span class="admin-header__user">{{ auth.user()?.email }}</span>
            <button class="btn btn-ghost admin-header__logout" type="button" (click)="logout()">
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main class="admin-main container">
        @if (loading()) {
          <div class="admin-loading">
            <div class="admin-loading__spinner"></div>
            <p>Loading dashboard data…</p>
          </div>
        } @else if (loadError()) {
          <div class="admin-error">
            <h2>Unable to load data</h2>
            <p>{{ loadError() }}</p>
            <button class="btn btn-primary" type="button" (click)="loadData()">Retry</button>
          </div>
        } @else {
          <section class="admin-section">
            <div class="admin-section__head">
              <span class="eyebrow">Overview</span>
              <h1>Welcome back</h1>
              <p class="admin-section__lead">
                Real-time insights for {{ company.name }} website activity.
              </p>
            </div>

            <div class="stats-grid">
              <article class="stat-card">
                <span class="stat-card__label">Contact Requests</span>
                <strong class="stat-card__value">{{ contacts().length }}</strong>
                <span class="stat-card__hint">Total form submissions</span>
              </article>
              <article class="stat-card stat-card--blue">
                <span class="stat-card__label">Page Views</span>
                <strong class="stat-card__value">{{ pageViews().length }}</strong>
                <span class="stat-card__hint">All tracked navigations</span>
              </article>
              <article class="stat-card stat-card--green">
                <span class="stat-card__label">Unique Sessions</span>
                <strong class="stat-card__value">{{ uniqueSessions() }}</strong>
                <span class="stat-card__hint">Distinct visitors</span>
              </article>
              <article class="stat-card stat-card--navy">
                <span class="stat-card__label">Top Service</span>
                <strong class="stat-card__value stat-card__value--text">{{ topService() ?? '—' }}</strong>
                <span class="stat-card__hint">Most viewed service page</span>
              </article>
            </div>
          </section>

          <section class="admin-section">
            <div class="panel">
              <div class="panel__head">
                <div>
                  <h2>Service Interest</h2>
                  <p>Page views and contact requests per service</p>
                </div>
              </div>
              <div class="service-chart">
                @for (item of serviceInterest(); track item.service) {
                  <div class="service-chart__row">
                    <div class="service-chart__meta">
                      <span class="service-chart__name">{{ item.service }}</span>
                      <span class="service-chart__counts">
                        {{ item.views }} views · {{ item.contacts }} contacts
                      </span>
                    </div>
                    <div class="service-chart__bars">
                      <div class="bar bar--views" [style.width.%]="barWidth(item.views, maxViews())">
                        <span>Views</span>
                      </div>
                      <div
                        class="bar bar--contacts"
                        [style.width.%]="barWidth(item.contacts, maxContacts())"
                      >
                        <span>Contacts</span>
                      </div>
                    </div>
                  </div>
                } @empty {
                  <p class="panel__empty">No service activity recorded yet.</p>
                }
              </div>
            </div>
          </section>

          <section class="admin-section">
            <div class="panel">
              <div class="panel__head">
                <div>
                  <h2>Contact Requests</h2>
                  <p>Leads submitted via the website contact form</p>
                </div>
                <label class="filter">
                  <span>Filter by service</span>
                  <select
                    [ngModel]="contactServiceFilter()"
                    (ngModelChange)="contactServiceFilter.set($event)"
                  >
                    <option value="">All services</option>
                    @for (svc of serviceOptions; track svc) {
                      <option [value]="svc">{{ svc || 'General inquiry' }}</option>
                    }
                  </select>
                </label>
              </div>

              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Service</th>
                      <th>Message</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (c of filteredContacts(); track c.id) {
                      <tr>
                        <td>{{ c.name }}</td>
                        <td><a [href]="'mailto:' + c.email">{{ c.email }}</a></td>
                        <td>{{ c.phone || '—' }}</td>
                        <td>{{ c.service || '—' }}</td>
                        <td class="cell-message">{{ c.message }}</td>
                        <td class="cell-date">{{ c.createdAt | date: 'medium' }}</td>
                      </tr>
                    } @empty {
                      <tr>
                        <td colspan="6" class="panel__empty">No contact requests yet.</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section class="admin-section">
            <div class="panel">
              <div class="panel__head">
                <div>
                  <h2>Website Activity</h2>
                  <p>Route navigations tracked across the site</p>
                </div>
              </div>

              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Timestamp</th>
                      <th>Path / Service</th>
                      <th>Location</th>
                      <th>Session</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (v of pageViews(); track v.id) {
                      <tr>
                        <td class="cell-date">{{ v.timestamp | date: 'medium' }}</td>
                        <td>
                          <span class="path">{{ v.path }}</span>
                          @if (v.serviceTitle) {
                            <span class="path-service">{{ v.serviceTitle }}</span>
                          }
                        </td>
                        <td>{{ formatLocation(v) }}</td>
                        <td class="cell-session" [title]="v.sessionId">{{ v.sessionId.slice(0, 8) }}…</td>
                      </tr>
                    } @empty {
                      <tr>
                        <td colspan="4" class="panel__empty">No page views recorded yet.</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        }
      </main>
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100vh;
      background: var(--gray-50);
    }

    .admin-header {
      background: var(--grad-navy);
      color: var(--white);
      padding: 18px 0;
      position: sticky;
      top: 0;
      z-index: 50;
      box-shadow: var(--shadow-md);
    }

    .admin-header__inner {
      max-width: var(--container);
      margin: 0 auto;
      padding: 0 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
    }

    .admin-header__brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-sub {
      font-size: 0.72rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      opacity: 0.85;
      line-height: 1.2;
    }

    .admin-header__actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .admin-header__user {
      font-size: 0.88rem;
      opacity: 0.85;
    }

    .admin-header__logout {
      padding: 10px 20px;
      font-size: 0.85rem;
    }

    .admin-main {
      padding: 40px 24px 80px;
    }

    .admin-section {
      margin-bottom: 40px;
    }

    .admin-section__head {
      margin-bottom: 24px;
    }

    .admin-section__head h1 {
      font-size: clamp(1.6rem, 3vw, 2.2rem);
      margin: 6px 0 8px;
    }

    .admin-section__lead {
      color: var(--gray-500);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 18px;
    }

    .stat-card {
      background: var(--white);
      border-radius: var(--radius);
      padding: 24px;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--gray-200);
      border-top: 4px solid var(--blue);
    }

    .stat-card--blue {
      border-top-color: var(--blue);
    }

    .stat-card--green {
      border-top-color: var(--green);
    }

    .stat-card--navy {
      border-top-color: var(--navy);
    }

    .stat-card__label {
      display: block;
      font-family: 'Sora', sans-serif;
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--gray-500);
      margin-bottom: 10px;
    }

    .stat-card__value {
      display: block;
      font-family: 'Sora', sans-serif;
      font-size: 2.2rem;
      font-weight: 800;
      color: var(--navy);
      line-height: 1.1;
    }

    .stat-card__value--text {
      font-size: 1.15rem;
      line-height: 1.3;
    }

    .stat-card__hint {
      display: block;
      margin-top: 8px;
      font-size: 0.82rem;
      color: var(--gray-400);
    }

    .panel {
      background: var(--white);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--gray-200);
      overflow: hidden;
    }

    .panel__head {
      padding: 24px 28px;
      border-bottom: 1px solid var(--gray-100);
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
    }

    .panel__head h2 {
      font-size: 1.25rem;
      margin-bottom: 4px;
    }

    .panel__head p {
      font-size: 0.9rem;
      color: var(--gray-500);
    }

    .panel__empty {
      text-align: center;
      color: var(--gray-400);
      padding: 32px 16px;
    }

    .filter {
      display: grid;
      gap: 6px;
      min-width: 200px;
    }

    .filter span {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--gray-500);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }

    .filter select {
      padding: 10px 14px;
      border: 1px solid var(--gray-200);
      border-radius: 10px;
      font-size: 0.9rem;
      background: var(--white);
    }

    .service-chart {
      padding: 24px 28px 28px;
      display: grid;
      gap: 20px;
    }

    .service-chart__row {
      display: grid;
      gap: 10px;
    }

    .service-chart__meta {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .service-chart__name {
      font-family: 'Sora', sans-serif;
      font-weight: 600;
      font-size: 0.92rem;
      color: var(--navy);
    }

    .service-chart__counts {
      font-size: 0.82rem;
      color: var(--gray-500);
    }

    .service-chart__bars {
      display: grid;
      gap: 6px;
    }

    .bar {
      height: 28px;
      border-radius: 8px;
      min-width: 48px;
      display: flex;
      align-items: center;
      padding: 0 12px;
      font-size: 0.72rem;
      font-weight: 600;
      color: var(--white);
      transition: width 0.6s var(--ease);
    }

    .bar--views {
      background: linear-gradient(90deg, var(--blue), var(--blue-bright));
    }

    .bar--contacts {
      background: linear-gradient(90deg, var(--green), var(--green-bright));
    }

    .table-wrap {
      overflow-x: auto;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.88rem;
    }

    .data-table th,
    .data-table td {
      padding: 14px 20px;
      text-align: left;
      border-bottom: 1px solid var(--gray-100);
      vertical-align: top;
    }

    .data-table th {
      font-family: 'Sora', sans-serif;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--gray-500);
      background: var(--gray-50);
      white-space: nowrap;
    }

    .data-table tbody tr:hover {
      background: rgba(27, 117, 188, 0.03);
    }

    .data-table a {
      color: var(--blue);
    }

    .cell-message {
      max-width: 280px;
      white-space: pre-wrap;
      word-break: break-word;
      color: var(--gray-700);
    }

    .cell-date {
      white-space: nowrap;
      color: var(--gray-500);
      font-size: 0.82rem;
    }

    .cell-session {
      font-family: ui-monospace, monospace;
      font-size: 0.78rem;
      color: var(--gray-500);
    }

    .path {
      display: block;
      font-family: ui-monospace, monospace;
      font-size: 0.8rem;
      color: var(--navy);
    }

    .path-service {
      display: block;
      margin-top: 4px;
      font-size: 0.82rem;
      color: var(--blue);
      font-weight: 600;
    }

    .admin-loading,
    .admin-error {
      text-align: center;
      padding: 80px 20px;
    }

    .admin-loading__spinner {
      width: 44px;
      height: 44px;
      margin: 0 auto 16px;
      border: 3px solid var(--gray-200);
      border-top-color: var(--blue);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .admin-error h2 {
      margin-bottom: 8px;
    }

    .admin-error p {
      color: var(--gray-500);
      margin-bottom: 20px;
    }

    @media (max-width: 768px) {
      .admin-header__user {
        display: none;
      }

      .brand-sub {
        font-size: 0.65rem;
      }

      .data-table th,
      .data-table td {
        padding: 12px 14px;
      }
    }
  `,
})
export class AdminDashboardComponent implements OnInit {
  readonly auth = inject(AuthService);
  private firebase = inject(FirebaseService);
  private router = inject(Router);

  readonly company = COMPANY;
  readonly loading = signal(true);
  readonly loadError = signal('');
  readonly contacts = signal<ContactRecord[]>([]);
  readonly pageViews = signal<PageViewRecord[]>([]);
  readonly contactServiceFilter = signal('');

  readonly serviceOptions = ['', ...SERVICES.map((s) => s.title)];

  readonly filteredContacts = computed(() => {
    const filter = this.contactServiceFilter().trim();
    const list = this.contacts();
    if (!filter) return list;
    return list.filter((c) => c.service === filter);
  });

  readonly uniqueSessions = computed(() => {
    return new Set(this.pageViews().map((v) => v.sessionId).filter(Boolean)).size;
  });

  readonly topService = computed(() => {
    const counts = new Map<string, number>();
    for (const view of this.pageViews()) {
      if (!view.serviceTitle) continue;
      counts.set(view.serviceTitle, (counts.get(view.serviceTitle) ?? 0) + 1);
    }
    let top: string | null = null;
    let max = 0;
    for (const [name, count] of counts) {
      if (count > max) {
        max = count;
        top = name;
      }
    }
    return top;
  });

  readonly serviceInterest = computed((): ServiceInterest[] => {
    const map = new Map<string, ServiceInterest>();

    for (const svc of SERVICES) {
      map.set(svc.title, { service: svc.title, views: 0, contacts: 0 });
    }

    for (const view of this.pageViews()) {
      if (!view.serviceTitle) continue;
      const entry = map.get(view.serviceTitle) ?? {
        service: view.serviceTitle,
        views: 0,
        contacts: 0,
      };
      entry.views += 1;
      map.set(view.serviceTitle, entry);
    }

    for (const contact of this.contacts()) {
      const key = contact.service?.trim();
      if (!key) continue;
      const entry = map.get(key) ?? { service: key, views: 0, contacts: 0 };
      entry.contacts += 1;
      map.set(key, entry);
    }

    return [...map.values()]
      .filter((item) => item.views > 0 || item.contacts > 0)
      .sort((a, b) => b.views + b.contacts - (a.views + a.contacts));
  });

  readonly maxViews = computed(() =>
    Math.max(1, ...this.serviceInterest().map((item) => item.views)),
  );

  readonly maxContacts = computed(() =>
    Math.max(1, ...this.serviceInterest().map((item) => item.contacts)),
  );

  ngOnInit(): void {
    void this.loadData();
  }

  async loadData(): Promise<void> {
    this.loading.set(true);
    this.loadError.set('');

    try {
      const [contacts, pageViews] = await Promise.all([
        this.firebase.getContacts(),
        this.firebase.getPageViews(),
      ]);
      this.contacts.set(contacts);
      this.pageViews.set(pageViews);
    } catch {
      this.loadError.set(
        'Could not fetch Firestore data. Ensure you are signed in and Firestore rules are deployed.',
      );
    } finally {
      this.loading.set(false);
    }
  }

  barWidth(value: number, max: number): number {
    if (value <= 0) return 0;
    return Math.max(8, (value / max) * 100);
  }

  formatLocation(view: PageViewRecord): string {
    const parts = [view.city, view.region, view.country].filter(Boolean);
    return parts.length ? parts.join(', ') : 'Unknown';
  }

  async logout(): Promise<void> {
    await this.auth.logout();
    await this.router.navigate(['/admin']);
  }
}
