import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY } from '../shared/site-data';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="legal">
      <div class="container legal__inner">
        <nav class="legal__breadcrumb" aria-label="Breadcrumb">
          <a routerLink="/">Home</a> / Privacy Policy
        </nav>
        <h1>Privacy Policy</h1>
        <p class="legal__updated">Last updated: June 2026</p>

        <div class="legal__body">
          <p>
            {{ company.name }} ("Upstack", "we", "us") respects your privacy. This policy explains
            how we collect, use and protect personal information when you visit
            <a [href]="'https://' + company.website" target="_blank" rel="noopener">{{ company.website }}</a>
            or submit our contact form.
          </p>

          <h2>Information we collect</h2>
          <ul>
            <li><strong>Contact details</strong> — name, email, phone number and message content when you use our contact form.</li>
            <li><strong>Service interest</strong> — the service you select on the form, if provided.</li>
            <li><strong>Technical data</strong> — standard server and analytics logs (browser type, pages visited, approximate location).</li>
          </ul>

          <h2>How we use your information</h2>
          <ul>
            <li>To respond to enquiries and provide requested services.</li>
            <li>To improve our website and customer experience.</li>
            <li>To comply with legal obligations.</li>
          </ul>

          <h2>Storage & security</h2>
          <p>
            Contact submissions are stored securely in Google Cloud Firestore. Access is restricted
            to authorised Upstack staff. We do not sell your personal data to third parties.
          </p>

          <h2>Data retention</h2>
          <p>
            We retain contact enquiries for as long as needed to respond and maintain business records,
            typically up to 24 months unless a longer period is required by law.
          </p>

          <h2>Your rights</h2>
          <p>
            Under applicable data protection law (including Kenya's Data Protection Act), you may request
            access, correction or deletion of your personal data by emailing
            <a [href]="'mailto:' + company.email">{{ company.email }}</a>.
          </p>

          <h2>Contact</h2>
          <p>
            {{ company.name }} · {{ company.location }} ·
            <a [href]="'mailto:' + company.email">{{ company.email }}</a> ·
            <a [href]="company.phoneHref">{{ company.phone }}</a>
          </p>
        </div>

        <a class="legal__back" routerLink="/">← Back to Home</a>
      </div>
    </section>
  `,
  styles: [`
    .legal { padding: 140px 0 100px; }
    .legal .legal__inner { max-width: 860px; margin: 0 auto; padding: clamp(28px, 5vw, 56px); background: rgba(4, 7, 13, .78);
      border: 1px solid var(--line); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); position: relative; }
    .legal__inner::before { content: ''; position: absolute; top: -1px; left: -1px; width: 14px; height: 14px;
      border: solid var(--acc); border-width: 2px 0 0 2px; }
    .legal__breadcrumb { font-family: var(--mono); font-size: .7rem; letter-spacing: .08em; text-transform: uppercase;
      color: var(--muted); margin-bottom: 22px; }
    .legal__breadcrumb a { color: var(--acc); }
    .legal h1 { font-size: clamp(2.2rem, 5vw, 3.6rem); letter-spacing: -.04em; line-height: 1; margin-bottom: 10px; }
    .legal__updated { font-family: var(--mono); font-size: .72rem; color: var(--muted); margin-bottom: 34px; }
    .legal__body h2 { font-size: 1.25rem; font-weight: 500; margin: 32px 0 12px; padding-top: 20px; border-top: 1px solid var(--line); }
    .legal__body p, .legal__body li { color: var(--ink-2); line-height: 1.75; font-size: .98rem; }
    .legal__body strong { color: var(--ink); }
    .legal__body ul { display: flex; flex-direction: column; gap: 10px; padding-left: 20px; list-style: square; }
    .legal__body li::marker { color: var(--acc); }
    .legal__body a { color: var(--acc); text-decoration: underline; text-underline-offset: 3px; }
    .legal__back { display: inline-block; margin-top: 40px; font-family: var(--mono); font-size: .76rem; letter-spacing: .08em;
      text-transform: uppercase; color: var(--acc); }
    .legal__back:hover { color: var(--ink); }
  `],
})
export class PrivacyComponent implements OnInit {
  private seo = inject(SeoService);
  protected readonly company = COMPANY;

  ngOnInit(): void {
    this.seo.update({
      title: 'Privacy Policy — Upstack Kenya Limited',
      description: 'How Upstack Kenya Limited collects, uses and protects your personal information.',
      path: '/privacy',
    });
  }
}
