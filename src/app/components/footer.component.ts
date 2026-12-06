import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LAYERS } from '../shared/scene.service';
import { COMPANY, SERVICES, Service } from '../shared/site-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="footer__top">
        <div class="footer__brand">
          <a class="brand" routerLink="/" aria-label="Upstack Kenya Limited — Home">
            <img src="/images/logo-full.png" alt="Upstack Kenya Limited logo" width="210" height="150" loading="lazy" />
          </a>
          <p>
            Servers, security, software and AI for businesses in Kenya, from one team in
            {{ company.location }}.
          </p>
          <a class="footer__wa" [href]="company.whatsappHref" target="_blank" rel="noopener noreferrer">
            WhatsApp {{ company.whatsappDisplay }} →
          </a>
          <p class="footer__apps">
            Our apps: <a routerLink="/salon-hub">Salon Hub</a> · <a routerLink="/smartstock-pos">SmartStock POS</a> · <a href="/fleetview/">FleetView</a>
          </p>
        </div>

        @for (l of layers; track l.index) {
          <div class="footer__col">
            <h4><span>0{{ l.index + 1 }}</span> {{ l.name }}</h4>
            <ul>
              @for (s of l.services; track s.slug) {
                <li><a [routerLink]="['/services', s.slug]">{{ s.title }}</a></li>
              }
            </ul>
          </div>
        }
      </div>

      <div class="footer__bar">
        <span>&copy; {{ year }} {{ company.name }}</span>
        <span class="footer__contact">
          <a [href]="company.phoneHref">{{ company.phone }}</a>
          <a [href]="'mailto:' + company.email">{{ company.email }}</a>
        </span>
        <span class="footer__legal">
          <a routerLink="/privacy">Privacy</a>
          <a routerLink="/terms">Terms</a>
        </span>
      </div>
    </footer>
  `,
  styles: [`
    .footer { position: relative; z-index: 1; border-top: 1px solid var(--line); background: rgba(4, 7, 13, .82);
      backdrop-filter: blur(10px); color: var(--muted); }
    .footer__top { max-width: 1440px; margin: 0 auto; padding: 64px clamp(16px, 6vw, 96px) 44px;
      display: grid; grid-template-columns: 1.4fr repeat(4, 1fr); gap: 36px; }
    .brand { display: inline-flex; background: #fff; padding: 10px 14px; line-height: 0; box-shadow: 0 0 0 1px rgba(57,181,74,.45); }
    .brand img { height: 92px; width: auto; }
    .footer__apps { margin-top: 14px; font-family: var(--mono); font-size: .72rem; letter-spacing: .06em; }
    .footer__apps a { color: var(--ink); border-bottom: 1px solid var(--line-2); }
    .footer__apps a:hover { color: var(--acc); border-color: var(--acc); }
    .footer__brand p { margin: 14px 0 18px; font-size: .92rem; max-width: 34ch; }
    .footer__wa { font-family: var(--mono); font-size: .74rem; letter-spacing: .08em; text-transform: uppercase; color: #25d366; }
    .footer__col h4 { font-family: var(--mono); font-size: .7rem; font-weight: 400; letter-spacing: .12em; text-transform: uppercase;
      color: var(--ink); margin-bottom: 14px; }
    .footer__col h4 span { color: var(--acc); }
    .footer__col ul { display: grid; gap: 9px; }
    .footer__col a { font-size: .88rem; transition: color .2s; }
    .footer__col a:hover, .footer__bar a:hover { color: var(--ink); }

    .footer__bar { max-width: 1440px; margin: 0 auto; padding: 20px clamp(16px, 6vw, 96px) 28px; border-top: 1px solid var(--line);
      display: flex; flex-wrap: wrap; gap: 12px 28px; justify-content: space-between; font-family: var(--mono); font-size: .72rem; }
    .footer__contact, .footer__legal { display: flex; flex-wrap: wrap; gap: 20px; }

    @media (max-width: 1080px) { .footer__top { grid-template-columns: repeat(2, 1fr); } .footer__brand { grid-column: 1 / -1; } }
    @media (max-width: 560px) { .footer__top { grid-template-columns: 1fr; } .footer__bar { padding-bottom: 90px; } }
  `],
})
export class FooterComponent {
  protected readonly company = COMPANY;
  protected readonly year = new Date().getFullYear();
  protected readonly layers = LAYERS.map((l) => ({
    ...l,
    services: l.slugs.map((slug) => SERVICES.find((s) => s.slug === slug)).filter((s): s is Service => !!s),
  }));
}
