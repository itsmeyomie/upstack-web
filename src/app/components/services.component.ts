import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { LAYERS } from '../shared/scene.service';
import { Service, getServiceBySlug } from '../shared/site-data';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink, IconComponent, RevealDirective],
  template: `
    <section class="section services" id="services">
      <div class="wrap">
        <div class="services__head">
          <span class="eyebrow" appReveal>Our services · 4 layers</span>
          <h2 class="section-title" appReveal [revealDelay]="60">Everything your business runs on, <span class="accent">in one stack.</span></h2>
        </div>

        @for (layer of groups; track layer.index) {
          <div class="band" appReveal>
            <header class="band__head">
              <span class="band__no">0{{ layer.index + 1 }}</span>
              <div>
                <h3>{{ layer.name }}</h3>
                <p>{{ layer.blurb }}</p>
              </div>
            </header>

            <div class="band__grid">
              @for (s of layer.services; track s.slug) {
                <a class="card panel" [routerLink]="['/services', s.slug]">
                  <div class="card__media">
                    <img [src]="s.image" [alt]="s.title" loading="lazy" />
                  </div>
                  <div class="card__body">
                    <span class="card__tag"><app-icon [name]="s.icon" [size]="14" /> {{ s.short }}</span>
                    <h4>{{ s.title }}</h4>
                    <span class="card__go">Open <app-icon name="arrow" [size]="14" /></span>
                  </div>
                </a>
              }
            </div>
          </div>
        }

        <div class="band" id="apps" appReveal>
          <header class="band__head">
            <span class="band__no">++</span>
            <div>
              <h3>Our apps</h3>
              <p>Ready-made apps we build and run for Kenyan businesses. Try the demos.</p>
            </div>
          </header>
          <div class="band__grid">
            <a class="card panel" routerLink="/salon-hub">
              <div class="card__media"><img src="/salonhub/poster.jpg" alt="Salon Hub app" loading="lazy" /></div>
              <div class="card__body">
                <span class="card__tag"><app-icon name="mobile" [size]="14" /> Salon management</span>
                <h4>Salon Hub</h4>
                <span class="card__go">Open <app-icon name="arrow" [size]="14" /></span>
              </div>
            </a>
            <a class="card panel" routerLink="/smartstock-pos">
              <div class="card__media"><img src="/smartstock/media/demo-poster.jpg" alt="SmartStock POS app" loading="lazy" /></div>
              <div class="card__body">
                <span class="card__tag"><app-icon name="equipment" [size]="14" /> Shop point of sale</span>
                <h4>SmartStock POS</h4>
                <span class="card__go">Open <app-icon name="arrow" [size]="14" /></span>
              </div>
            </a>
            <a class="card panel" href="/fleetview/">
              <div class="card__media card__media--fleet" aria-hidden="true">
                <span>FLEET<b>VIEW</b></span>
                <small>Every part · every km · every shilling</small>
              </div>
              <div class="card__body">
                <span class="card__tag"><app-icon name="chart" [size]="14" /> Fleet management</span>
                <h4>FleetView</h4>
                <span class="card__go">Open <app-icon name="arrow" [size]="14" /></span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .wrap { max-width: 1280px; margin: 0 auto; padding: 0 clamp(16px, 6vw, 96px); }
    .services__head { max-width: 760px; margin-bottom: 64px; }

    .band { display: grid; grid-template-columns: 280px 1fr; gap: 40px; padding: 40px 0; border-top: 1px solid var(--line); }
    .band__head { display: flex; gap: 18px; align-items: flex-start; position: sticky; top: 110px; align-self: start; }
    .band__no { font-family: var(--mono); font-size: 3.4rem; line-height: 1; color: transparent; -webkit-text-stroke: 1px rgba(232,238,246,.35); }
    .band__head h3 { font-size: 1.6rem; margin-bottom: 8px; }
    .band__head p { color: var(--muted); font-size: .95rem; }

    .band__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 18px; }
    .card { display: flex; flex-direction: column; overflow: hidden; transition: border-color .25s, transform .35s cubic-bezier(.2,.8,.2,1); }
    .card:hover { border-color: var(--acc); transform: translateY(-4px); }
    .card__media { aspect-ratio: 16 / 10; overflow: hidden; background: #0a1220; }
    .card__media img { width: 100%; height: 100%; object-fit: cover; filter: saturate(.85) brightness(.85);
      transition: transform .6s cubic-bezier(.2,.8,.2,1), filter .4s; }
    .card:hover .card__media img { transform: scale(1.05); filter: saturate(1) brightness(1); }
    .card__media--fleet { display: grid; place-content: center; gap: 6px; text-align: center;
      background: linear-gradient(135deg, #2563eb 0%, #0ea5e9 45%, #10b981 100%); }
    .card__media--fleet span { font-family: var(--mono); font-size: 1.5rem; letter-spacing: .14em; color: #fff; }
    .card__media--fleet b { font-weight: 700; color: #04070d; }
    .card__media--fleet small { font-family: var(--mono); font-size: .6rem; letter-spacing: .1em; text-transform: uppercase; color: rgba(255,255,255,.85); }
    .card__body { padding: 16px 18px 18px; display: grid; gap: 8px; flex: 1; }
    .card__tag { font-family: var(--mono); font-size: .66rem; letter-spacing: .08em; text-transform: uppercase; color: var(--acc);
      display: inline-flex; align-items: center; gap: 6px; }
    .card h4 { font-size: 1.1rem; font-weight: 500; line-height: 1.25; }
    .card__go { margin-top: auto; font-family: var(--mono); font-size: .68rem; letter-spacing: .1em; text-transform: uppercase;
      color: var(--muted); display: inline-flex; align-items: center; gap: 6px; transition: color .2s, gap .2s; }
    .card:hover .card__go { color: var(--ink); gap: 10px; }

    @media (max-width: 900px) {
      .band { grid-template-columns: 1fr; gap: 22px; }
      .band__head { position: static; }
    }
  `],
})
export class ServicesComponent {
  protected readonly groups = LAYERS.map((l) => ({
    ...l,
    services: l.slugs.map((slug) => getServiceBySlug(slug)).filter((s): s is Service => !!s),
  }));
}
