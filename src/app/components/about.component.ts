import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { COMPANY } from '../shared/site-data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section class="section about" id="about">
      <div class="wrap about__grid">
        <div class="about__visual panel" appReveal>
          <img src="/images/photos/about.jpg" alt="Team working together at a table with laptops" loading="lazy" />
          <div class="about__hud">
            <span>REC ●</span>
            <span>NBO · {{ company.location }}</span>
          </div>
        </div>

        <div class="about__copy">
          <span class="eyebrow" appReveal>About Upstack</span>
          <h2 class="section-title" appReveal [revealDelay]="60">
            One team for the whole stack, <span class="accent">based in Nairobi.</span>
          </h2>
          <p class="about__lead" appReveal [revealDelay]="120">{{ company.about }}</p>

          <dl class="about__vm" appReveal [revealDelay]="160">
            <div>
              <dt>Vision</dt>
              <dd>{{ company.vision }}</dd>
            </div>
            <div>
              <dt>Mission</dt>
              <dd>{{ company.mission }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .wrap { max-width: 1280px; margin: 0 auto; padding: 0 clamp(16px, 6vw, 96px); }
    .about__grid { display: grid; grid-template-columns: .9fr 1.1fr; gap: clamp(32px, 6vw, 80px); align-items: center; }

    .about__visual { aspect-ratio: 4 / 3.6; overflow: hidden; }
    .about__visual img { width: 100%; height: 100%; object-fit: cover; filter: saturate(.85) contrast(1.05); }
    .about__hud { position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: space-between; padding: 12px 16px;
      font-family: var(--mono); font-size: .66rem; letter-spacing: .12em; text-transform: uppercase; color: var(--ink);
      background: linear-gradient(0deg, rgba(4,7,13,.85), transparent); }
    .about__hud span:first-child { color: #ff5a5a; }

    .about__lead { color: var(--ink-2); font-size: 1.05rem; margin: 6px 0 34px; }
    .about__vm { display: grid; gap: 0; border-top: 1px solid var(--line); }
    .about__vm div { display: grid; grid-template-columns: 120px 1fr; gap: 18px; padding: 18px 0; border-bottom: 1px solid var(--line); }
    .about__vm dt { font-family: var(--mono); font-size: .72rem; letter-spacing: .14em; text-transform: uppercase; color: var(--acc); padding-top: 3px; }
    .about__vm dd { color: var(--ink-2); font-size: .98rem; }

    @media (max-width: 900px) {
      .about__grid { grid-template-columns: 1fr; }
      .about__visual { aspect-ratio: 16 / 11; }
    }
    @media (max-width: 480px) { .about__vm div { grid-template-columns: 1fr; gap: 6px; } }
  `],
})
export class AboutComponent {
  protected readonly company = COMPANY;
}
