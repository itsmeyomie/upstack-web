import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { LAYERS } from '../shared/scene.service';
import { COMPANY, getWhatsAppUrl } from '../shared/site-data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, IconComponent, RevealDirective],
  template: `
    <section class="hero" id="home">
      <div class="hero__inner">
        <span class="eyebrow" appReveal>{{ company.name }} · {{ company.location }}</span>
        <h1 class="hero__title" appReveal [revealDelay]="60">
          Build the stack <span class="thin">your business runs on.</span>
        </h1>
        <p class="hero__lead" appReveal [revealDelay]="140">
          Servers, cameras, software and AI, set up by one team in Nairobi and supported
          around the clock.
        </p>
        <div class="hero__actions" appReveal [revealDelay]="220">
          <a class="btn btn-primary" routerLink="/" fragment="services">
            Explore the layers <app-icon name="arrow" [size]="16" />
          </a>
          <a class="btn btn-whatsapp" [href]="whatsappUrl" target="_blank" rel="noopener noreferrer">
            <app-icon name="whatsapp" [size]="16" /> WhatsApp {{ company.whatsappDisplay }}
          </a>
        </div>
        <div class="hero__hint" appReveal [revealDelay]="300"><i></i>Scroll</div>
      </div>

      <div class="hero__layers">
        @for (l of layers; track l.index) {
          <a class="layer" routerLink="/services/{{ l.slugs[0] }}">
            <span class="layer__no">0{{ l.index + 1 }}</span>
            <strong>{{ l.name }}</strong>
            <span class="layer__count">{{ l.slugs.length }} services</span>
          </a>
        }
      </div>
    </section>
  `,
  styles: [`
    .hero { position: relative; min-height: 100vh; display: flex; flex-direction: column; justify-content: center;
      padding: 140px clamp(16px, 6vw, 96px) 0; }
    .hero__inner { width: 100%; max-width: 1280px; margin: 0 auto; flex: 1; display: flex; flex-direction: column; justify-content: center; }
    .hero__title { font-size: clamp(3rem, 8.6vw, 8.2rem); line-height: .92; letter-spacing: -.05em; font-weight: 700; max-width: 11ch; }
    .thin { font-weight: 400; color: var(--muted); }
    .hero__lead { margin-top: 28px; max-width: 44ch; font-size: clamp(1rem, 1.4vw, 1.2rem); color: var(--ink-2); }
    .hero__actions { margin-top: 40px; display: flex; flex-wrap: wrap; gap: 14px; }
    .hero__hint { margin: 56px 0 40px; font-family: var(--mono); font-size: .7rem; letter-spacing: .16em; color: var(--muted); text-transform: uppercase; }
    .hero__hint i { display: inline-block; width: 1px; height: 34px; background: var(--acc); vertical-align: middle; margin-right: 12px;
      animation: drip 2.2s ease-in-out infinite; transform-origin: top; }
    @keyframes drip { 0%, 100% { transform: scaleY(.2); } 50% { transform: scaleY(1); } }

    .hero__layers { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line);
      margin: 0 calc(-1 * clamp(16px, 6vw, 96px)); background: rgba(4, 7, 13, .55); backdrop-filter: blur(8px); }
    .layer { padding: 22px clamp(16px, 2.4vw, 32px); border-right: 1px solid var(--line); display: grid; gap: 4px;
      transition: background .25s; }
    .layer:last-child { border-right: 0; }
    .layer:hover { background: rgba(57, 181, 74, .08); }
    .layer__no { font-family: var(--mono); font-size: .7rem; color: var(--acc); }
    .layer strong { font-size: 1.1rem; font-weight: 500; }
    .layer__count { font-family: var(--mono); font-size: .68rem; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }

    @media (max-width: 760px) {
      .hero__layers { grid-template-columns: repeat(2, 1fr); }
      .layer:nth-child(2) { border-right: 0; }
      .layer:nth-child(-n+2) { border-bottom: 1px solid var(--line); }
    }
    @media (prefers-reduced-motion: reduce) { .hero__hint i { animation: none; } }
  `],
})
export class HeroComponent {
  protected readonly company = COMPANY;
  protected readonly layers = LAYERS;
  protected readonly whatsappUrl = getWhatsAppUrl('Hello Upstack, I would like to enquire about your services.');
}
