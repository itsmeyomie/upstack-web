import { Injectable, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { FirebaseService } from './firebase.service';
import { getServiceBySlug } from './site-data';

const SESSION_KEY = 'upstack_session_id';
const GEO_KEY = 'upstack_geo';

interface GeoLocation {
  city: string | null;
  country: string | null;
  region: string | null;
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private router = inject(Router);
  private firebase = inject(FirebaseService);

  private initialized = false;
  private geoPromise: Promise<GeoLocation> | null = null;

  init(): void {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    this.prefetchLocation();

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        void this.trackNavigation(event.urlAfterRedirects);
      });
  }

  private prefetchLocation(): void {
    this.geoPromise = this.fetchLocation();
  }

  private getSessionId(): string {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  }

  private async fetchLocation(): Promise<GeoLocation> {
    const empty: GeoLocation = { city: null, country: null, region: null };
    try {
      const cached = sessionStorage.getItem(GEO_KEY);
      if (cached) {
        return JSON.parse(cached) as GeoLocation;
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
      clearTimeout(timeout);

      if (!res.ok) return empty;

      const data = (await res.json()) as {
        city?: string;
        country_name?: string;
        region?: string;
      };

      const geo: GeoLocation = {
        city: data.city ?? null,
        country: data.country_name ?? null,
        region: data.region ?? null,
      };
      sessionStorage.setItem(GEO_KEY, JSON.stringify(geo));
      return geo;
    } catch {
      return empty;
    }
  }

  private parseService(path: string): { slug: string | null; title: string | null } {
    const match = path.match(/^\/services\/([^/?#]+)/);
    if (!match) {
      return { slug: null, title: null };
    }
    const slug = decodeURIComponent(match[1]);
    const service = getServiceBySlug(slug);
    return { slug, title: service?.title ?? slug };
  }

  private async trackNavigation(url: string): Promise<void> {
    if (!this.firebase.isConfigured) return;

    const path = url.split('?')[0].split('#')[0];
    if (path.startsWith('/admin')) return;

    const { slug, title } = this.parseService(path);
    const geo = this.geoPromise ? await this.geoPromise : await this.fetchLocation();

    void this.firebase.trackPageView({
      path,
      serviceSlug: slug,
      serviceTitle: title,
      referrer: document.referrer || '',
      userAgent: navigator.userAgent,
      sessionId: this.getSessionId(),
      city: geo.city,
      country: geo.country,
      region: geo.region,
    });
  }
}
