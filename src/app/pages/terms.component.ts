import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY } from '../shared/site-data';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="legal">
      <div class="container legal__inner">
        <nav class="legal__breadcrumb" aria-label="Breadcrumb">
          <a routerLink="/">Home</a> / Terms of Service
        </nav>
        <h1>Terms of Service</h1>
        <p class="legal__updated">Last updated: June 2026</p>

        <div class="legal__body">
          <p>
            These terms govern your use of the {{ company.website }} website operated by
            {{ company.name }}. By using this site, you agree to these terms.
          </p>

          <h2>Services</h2>
          <p>
            Information on this website describes technology services offered by Upstack. Specific
            scope, pricing and delivery terms are agreed separately in writing for each engagement.
          </p>

          <h2>Website use</h2>
          <ul>
            <li>You may browse this site for lawful purposes only.</li>
            <li>You must not attempt to disrupt, damage or gain unauthorised access to our systems.</li>
            <li>Content on this site is for general information and may change without notice.</li>
          </ul>

          <h2>Intellectual property</h2>
          <p>
            All branding, text, design and materials on this website are owned by {{ company.name }}
            unless otherwise stated. You may not reproduce them without written permission.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            We provide this website "as is". To the fullest extent permitted by law, Upstack is not
            liable for indirect or consequential damages arising from use of this website. Nothing
            here limits liability that cannot be excluded under applicable law.
          </p>

          <h2>Governing law</h2>
          <p>These terms are governed by the laws of the Republic of Kenya.</p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: <a [href]="'mailto:' + company.email">{{ company.email }}</a> ·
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
export class TermsComponent implements OnInit {
  private seo = inject(SeoService);
  protected readonly company = COMPANY;

  ngOnInit(): void {
    this.seo.update({
      title: 'Terms of Service — Upstack Kenya Limited',
      description: 'Terms and conditions for using the Upstack Kenya Limited website.',
      path: '/terms',
    });
  }
}
