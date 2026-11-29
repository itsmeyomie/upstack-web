import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { CLIENTS } from '../shared/site-data';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section class="section section--tight clients" id="clients">
      <div class="wrap">
        <div class="clients__row" appReveal>
          <span class="eyebrow clients__label">Trusted by</span>
          @for (c of clients; track c) {
            <span class="client">{{ c }}</span>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .wrap { max-width: 1280px; margin: 0 auto; padding: 0 clamp(16px, 6vw, 96px); }
    .clients__row { display: flex; flex-wrap: wrap; align-items: center; gap: 0; border-top: 1px solid var(--line);
      border-bottom: 1px solid var(--line); }
    .clients__label { margin: 0; padding: 26px 32px 26px 0; }
    .client { flex: 1 1 200px; padding: 26px 24px; border-left: 1px solid var(--line); font-size: clamp(1.1rem, 2vw, 1.45rem);
      font-weight: 500; letter-spacing: -.02em; color: var(--ink-2); text-align: center; transition: color .2s; }
    .client:hover { color: var(--ink); }
    @media (max-width: 640px) {
      .clients__label { flex-basis: 100%; padding-bottom: 6px; }
      .client { flex-basis: 100%; border-left: 0; border-top: 1px solid var(--line); text-align: left; padding: 18px 0; }
    }
  `],
})
export class ClientsComponent {
  protected readonly clients = CLIENTS;
}
