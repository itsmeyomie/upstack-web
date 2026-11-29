import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../shared/icon.component';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <section class="lost">
      <div class="lost__inner">
        <span class="eyebrow">Error 404 · Signal lost</span>
        <h1 class="lost__code" data-text="404">404</h1>
        <h2>This layer doesn't exist.</h2>
        <p>The page you're looking for was moved, renamed or never built. The rest of the stack is still running.</p>
        <div class="lost__actions">
          <a class="btn btn-primary" routerLink="/">Back to home <app-icon name="arrow" [size]="16" /></a>
          <a class="btn btn-ghost" routerLink="/" fragment="services">Browse services</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .lost { min-height: 100vh; display: flex; align-items: center; padding: 120px clamp(16px, 6vw, 96px) 80px; }
    .lost__inner { max-width: 1280px; width: 100%; margin: 0 auto; }
    .lost__code { position: relative; font-family: var(--mono); font-size: clamp(6rem, 22vw, 16rem); line-height: .9; font-weight: 500;
      letter-spacing: -.06em; color: transparent; -webkit-text-stroke: 1.5px var(--ink); margin: 10px 0 18px; }
    .lost__code::before, .lost__code::after { content: attr(data-text); position: absolute; inset: 0; -webkit-text-stroke: 1.5px; }
    .lost__code::before { -webkit-text-stroke-color: var(--acc); transform: translate(-4px, 2px); opacity: .7;
      clip-path: inset(0 0 55% 0); animation: glitch 3.2s steps(2) infinite; }
    .lost__code::after { -webkit-text-stroke-color: #2196e3; transform: translate(4px, -2px); opacity: .7;
      clip-path: inset(58% 0 0 0); animation: glitch 2.7s steps(2) infinite reverse; }
    @keyframes glitch { 0%, 88%, 100% { transform: translate(0); } 90% { transform: translate(-8px, 3px); } 94% { transform: translate(6px, -2px); } }
    h2 { font-size: clamp(1.6rem, 3.4vw, 2.6rem); letter-spacing: -.03em; margin-bottom: 12px; }
    p { color: var(--ink-2); max-width: 48ch; }
    .lost__actions { margin-top: 34px; display: flex; flex-wrap: wrap; gap: 14px; }
    @media (prefers-reduced-motion: reduce) { .lost__code::before, .lost__code::after { animation: none; } }
  `],
})
export class NotFoundComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Page Not Found — Upstack Kenya Limited',
      description: 'The page you requested could not be found on Upstack Kenya Limited.',
      path: '/404',
    });
  }
}
