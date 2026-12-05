import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { NavbarComponent } from './components/navbar.component';
import { FooterComponent } from './components/footer.component';
import { WhatsappFloatComponent } from './shared/whatsapp-float.component';
import { AnalyticsService } from './shared/analytics.service';
import { StackSceneComponent } from './shared/stack-scene.component';
import { SceneService, getLayerForSlug } from './shared/scene.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, WhatsappFloatComponent, StackSceneComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private router = inject(Router);
  private analytics = inject(AnalyticsService);
  private scene = inject(SceneService);

  readonly isAdminRoute = signal(false);

  constructor() {
    this.analytics.init();
    this.syncRoute(this.router.url);

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.syncRoute(event.urlAfterRedirects));
  }

  /** Admin pages keep their own light theme; every public page gets the 3D theme and scene. */
  private syncRoute(url: string): void {
    const path = url.split('?')[0].split('#')[0];
    const admin = path.startsWith('/admin');
    this.isAdminRoute.set(admin);
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('theme-3d', !admin);
    }

    const service = path.match(/^\/services\/([^/]+)/);
    if (path === '/' || path === '') {
      this.scene.set('home');
    } else if (service) {
      const layer = getLayerForSlug(decodeURIComponent(service[1]));
      this.scene.set(layer ? 'service' : 'lost', layer?.index ?? -1);
    } else if (path === '/salon-hub' || path === '/smartstock-pos') {
      this.scene.set('service', 2); // an app we build: light up the Software layer
    } else if (path === '/privacy' || path === '/terms') {
      this.scene.set('page');
    } else {
      this.scene.set('lost');
    }
  }
}
