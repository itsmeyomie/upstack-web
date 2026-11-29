import { Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { SeoService } from '../shared/seo.service';
import { getLayerForSlug } from '../shared/scene.service';
import { COMPANY, getRelatedServices, getServiceBySlug, getServiceWhatsAppUrl } from '../shared/site-data';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [RouterLink, IconComponent, RevealDirective],
  template: `
    @if (service(); as s) {
      <section class="hero">
        <div class="wrap">
          <nav class="crumbs" appReveal aria-label="Breadcrumb">
            <a routerLink="/">Home</a> / <a routerLink="/" fragment="services">Services</a> / <span>{{ s.title }}</span>
          </nav>
          @if (layer(); as l) {
            <span class="eyebrow" appReveal [revealDelay]="40">Layer 0{{ l.index + 1 }} · {{ l.name }}</span>
          }
          <h1 class="hero__title" appReveal [revealDelay]="80">{{ s.title }}</h1>
          <p class="hero__lead" appReveal [revealDelay]="140">{{ s.overview }}</p>
          <div class="hero__actions" appReveal [revealDelay]="200">
            <a class="btn btn-primary" [href]="whatsappQuoteUrl()" target="_blank" rel="noopener noreferrer">
              Request this service <app-icon name="arrow" [size]="16" />
            </a>
            <a class="btn btn-ghost" routerLink="/" fragment="services">All services</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <div appReveal>
            <span class="eyebrow">Our approach</span>
            <h2 class="section-title">How we deliver it</h2>
            <p class="text">{{ s.approach }}</p>
            <ul class="ticks">
              @for (h of s.highlights; track h) {
                <li><app-icon name="check" [size]="16" /> {{ h }}</li>
              }
            </ul>
          </div>
          <figure class="photo panel" appReveal [revealDelay]="80">
            <img [src]="s.image" [alt]="s.title" loading="lazy" />
            <figcaption><span>{{ s.short }}</span><span>{{ company.location }}</span></figcaption>
          </figure>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <span class="eyebrow" appReveal>Process</span>
          <h2 class="section-title" appReveal [revealDelay]="60">From first call to handover</h2>
          <ol class="steps">
            @for (step of s.process; track step.title; let i = $index) {
              <li class="step" appReveal [revealDelay]="i * 70">
                <span class="step__no">0{{ i + 1 }}</span>
                <h3>{{ step.title }}</h3>
                <p>{{ step.description }}</p>
              </li>
            }
          </ol>
        </div>
      </section>

      <section class="section">
        <div class="wrap two">
          <div class="panel box" appReveal>
            <span class="eyebrow">What you receive</span>
            <h3>Deliverables</h3>
            <ul class="ticks">
              @for (d of s.deliverables; track d) { <li><app-icon name="check" [size]="16" /> {{ d }}</li> }
            </ul>
          </div>
          <div class="panel box" appReveal [revealDelay]="80">
            <span class="eyebrow">What changes</span>
            <h3>Outcomes</h3>
            <ul class="ticks">
              @for (o of s.outcomes; track o) { <li><app-icon name="growth" [size]="16" /> {{ o }}</li> }
            </ul>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <span class="eyebrow" appReveal>Related</span>
          <h2 class="section-title" appReveal [revealDelay]="60">Also in the stack</h2>
          <div class="related">
            @for (rel of related(); track rel.slug; let i = $index) {
              <a class="rel panel" [routerLink]="['/services', rel.slug]" appReveal [revealDelay]="i * 70">
                <img [src]="rel.image" [alt]="rel.title" loading="lazy" />
                <div>
                  <span>{{ rel.short }}</span>
                  <h3>{{ rel.title }}</h3>
                </div>
              </a>
            }
          </div>
        </div>
      </section>

      <section class="section cta">
        <div class="wrap">
          <span class="eyebrow" appReveal>Ready to start?</span>
          <h2 class="cta__title" appReveal [revealDelay]="60">Let&#39;s set up your <span>{{ s.title }}.</span></h2>
          <div class="hero__actions" appReveal [revealDelay]="120">
            <a class="btn btn-whatsapp" [href]="whatsappQuoteUrl()" target="_blank" rel="noopener noreferrer">
              <app-icon name="whatsapp" [size]="16" /> WhatsApp us
            </a>
            <a class="btn btn-ghost" [href]="company.phoneHref">Call {{ company.phone }}</a>
            <a class="btn btn-ghost" routerLink="/" fragment="contact">Send a message</a>
          </div>
        </div>
      </section>
    }
  `,
  styles: [`
    .wrap { max-width: 1280px; margin: 0 auto; padding: 0 clamp(16px, 6vw, 96px); }
    .hero { min-height: 88vh; display: flex; align-items: center; padding: 140px 0 60px; }
    .hero > .wrap { width: 100%; }
    .crumbs { font-family: var(--mono); font-size: .7rem; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin-bottom: 26px; }
    .crumbs a:hover { color: var(--ink); }
    .crumbs span { color: var(--ink-2); }
    .hero__title { font-size: clamp(2.6rem, 7vw, 6.4rem); line-height: .94; letter-spacing: -.05em; max-width: 12ch; }
    .hero__lead { margin-top: 24px; max-width: 52ch; color: var(--ink-2); font-size: clamp(1rem, 1.3vw, 1.15rem); }
    .hero__actions { margin-top: 36px; display: flex; flex-wrap: wrap; gap: 14px; }

    .split { display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(32px, 6vw, 80px); align-items: center; }
    .text { color: var(--ink-2); font-size: 1.04rem; margin-bottom: 24px; }
    .ticks { display: grid; border-top: 1px solid var(--line); }
    .ticks li { display: flex; gap: 12px; align-items: flex-start; padding: 12px 0; border-bottom: 1px solid var(--line); color: var(--ink-2); }
    .ticks app-icon { color: var(--acc); margin-top: 3px; flex-shrink: 0; }
    .photo { aspect-ratio: 4 / 3.4; overflow: hidden; }
    .photo img { width: 100%; height: 100%; object-fit: cover; filter: saturate(.85); }
    .photo figcaption { position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: space-between; padding: 12px 16px;
      font-family: var(--mono); font-size: .66rem; letter-spacing: .1em; text-transform: uppercase; background: linear-gradient(0deg, rgba(4,7,13,.9), transparent); }

    .steps { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); margin-top: 40px;
      border-top: 1px solid var(--line); border-left: 1px solid var(--line); background: rgba(4,7,13,.5); backdrop-filter: blur(8px); }
    .step { padding: 26px 24px 30px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
    .step__no { font-family: var(--mono); font-size: 2.4rem; line-height: 1; color: transparent; -webkit-text-stroke: 1px var(--acc); }
    .step h3 { font-size: 1.1rem; font-weight: 500; margin: 16px 0 8px; }
    .step p { color: var(--muted); font-size: .92rem; }

    .two { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
    .box { padding: clamp(24px, 3vw, 36px); }
    .box h3 { font-size: 1.6rem; margin-bottom: 16px; }

    .related { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 36px; }
    .rel { display: grid; grid-template-rows: auto 1fr; overflow: hidden; transition: border-color .25s, transform .35s cubic-bezier(.2,.8,.2,1); }
    .rel:hover { border-color: var(--acc); transform: translateY(-4px); }
    .rel img { aspect-ratio: 16 / 10; width: 100%; object-fit: cover; filter: saturate(.85) brightness(.85); }
    .rel div { padding: 16px 18px 20px; }
    .rel span { font-family: var(--mono); font-size: .66rem; letter-spacing: .08em; text-transform: uppercase; color: var(--acc); }
    .rel h3 { font-size: 1.1rem; font-weight: 500; margin-top: 6px; }

    .cta { padding-bottom: 140px; }
    .cta__title { font-size: clamp(2.4rem, 6vw, 5.4rem); line-height: .96; letter-spacing: -.045em; max-width: 16ch; }
    .cta__title span { color: var(--acc); }

    @media (max-width: 900px) {
      .split, .two { grid-template-columns: 1fr; }
      .related { grid-template-columns: 1fr; }
      .hero { min-height: 0; }
    }
  `],
})
export class ServiceDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private seo = inject(SeoService);

  protected readonly company = COMPANY;

  private slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')), {
    initialValue: '',
  });

  service = computed(() => getServiceBySlug(this.slug()) ?? null);

  layer = computed(() => getLayerForSlug(this.slug()) ?? null);

  related = computed(() => {
    const s = this.service();
    return s ? getRelatedServices(s) : [];
  });

  whatsappQuoteUrl(): string {
    const s = this.service();
    return s ? getServiceWhatsAppUrl(s.title) : COMPANY.whatsappHref;
  }

  constructor() {
    effect(() => {
      const slug = this.slug();
      if (slug && !getServiceBySlug(slug)) {
        void this.router.navigateByUrl('/404');
        return;
      }
      const s = this.service();
      if (s) {
        this.seo.update({
          title: `${s.title} — Upstack Kenya Limited`,
          description: s.overview,
          path: `/services/${s.slug}`,
          image: s.image,
          type: 'article',
        });
      }
    });
  }
}
