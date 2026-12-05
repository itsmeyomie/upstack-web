import { Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IconComponent } from '../shared/icon.component';
import { COMPANY } from '../shared/site-data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <header class="nav" [class.nav--scrolled]="scrolled() || isInnerPage()">
      <div class="nav__inner">
        <a class="brand" routerLink="/" (click)="close()" [attr.aria-label]="company.name + ' — Home'">
          <span class="brand__logo"><img src="/images/logo-mark.png" alt="" width="60" height="42" /></span>
          <span class="brand__word"><b>Up</b>stack<span class="brand__tag">Kenya Ltd</span></span>
        </a>

        <nav id="main-nav" class="nav__links" [class.is-open]="open()" aria-label="Main navigation">
          @for (link of links; track link.label; let i = $index) {
            <a [routerLink]="link.path" [fragment]="link.fragment" (click)="close()">
              <span class="nav__idx">0{{ i }}</span>{{ link.label }}
            </a>
          }
          <a class="nav__cta" routerLink="/" fragment="contact" (click)="close()">
            Get a quote <app-icon name="arrow" [size]="14" />
          </a>
        </nav>

        <button
          type="button"
          class="nav__toggle"
          (click)="toggle()"
          [attr.aria-expanded]="open()"
          [attr.aria-controls]="'main-nav'"
          [attr.aria-label]="open() ? 'Close menu' : 'Open menu'"
        >
          <app-icon [name]="open() ? 'close' : 'menu'" [size]="24" />
        </button>
      </div>
    </header>
    <div class="nav__backdrop" [class.is-open]="open()" (click)="close()" aria-hidden="true"></div>
  `,
  styles: [`
    .nav { position: fixed; inset: 0 0 auto 0; z-index: 100; padding: 20px 0;
      transition: background .35s ease, padding .35s ease, border-color .35s ease; border-bottom: 1px solid transparent; }
    .nav--scrolled { background: rgba(4, 7, 13, .78); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      padding: 12px 0; border-bottom-color: var(--line); }
    .nav__inner { display: flex; align-items: center; gap: 20px; padding: 0 clamp(16px, 4vw, 48px); max-width: 1440px; margin: 0 auto; }

    .brand { font-family: var(--display); font-weight: 700; font-size: 1.35rem; letter-spacing: -.03em; color: var(--ink);
      display: inline-flex; align-items: baseline; gap: 0; flex-shrink: 0; }
    .brand { gap: 12px; align-items: center !important; }
    .brand__logo { display: inline-flex; background: #fff; padding: 3px 6px; line-height: 0;
      box-shadow: 0 0 0 1px rgba(57,181,74,.5), 0 0 18px rgba(57,181,74,.25); }
    .brand__logo img { height: 30px; width: auto; }
    .brand__word { display: inline-flex; align-items: baseline; }
    .brand b { color: var(--acc); font-weight: 700; }
    .brand__tag { margin-left: 10px; font-family: var(--mono); font-size: .62rem; font-weight: 400; letter-spacing: .14em;
      text-transform: uppercase; color: var(--muted); }

    .nav__links { display: flex; align-items: center; justify-content: flex-end; flex: 1; gap: clamp(14px, 2.2vw, 30px); }
    .nav__links a { font-family: var(--mono); font-size: .74rem; letter-spacing: .08em; text-transform: uppercase;
      color: var(--muted); transition: color .2s; white-space: nowrap; display: inline-flex; align-items: baseline; gap: 6px; }
    .nav__links a:hover { color: var(--ink); }
    .nav__idx { color: var(--acc); font-size: .62rem; opacity: .8; }
    .nav__cta { border: 1px solid var(--acc); color: var(--acc) !important; padding: 9px 14px; gap: 8px !important; align-items: center !important; }
    .nav__cta:hover { background: var(--acc); color: var(--bg) !important; }

    .nav__toggle { display: none; margin-left: auto; color: var(--ink); width: 44px; height: 44px; align-items: center;
      justify-content: center; border: 1px solid var(--line-2); }
    .nav__backdrop { display: none; }

    @media (max-width: 1180px) {
      .nav__toggle { display: inline-flex; position: relative; z-index: 102; }
      .nav__links { position: fixed; inset: 0; z-index: 101; flex-direction: column; align-items: flex-start; justify-content: center;
        gap: 22px; padding: 90px 28px 40px; background: rgba(4, 7, 13, .96); backdrop-filter: blur(14px);
        transform: translateX(100%); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
      .nav__links.is-open { transform: none; }
      .nav__links a { font-family: var(--display); font-size: 1.9rem; letter-spacing: -.03em; text-transform: none; color: var(--ink); gap: 14px; }
      .nav__idx { font-family: var(--mono); font-size: .8rem; }
      .nav__cta { font-family: var(--mono) !important; font-size: .85rem !important; text-transform: uppercase !important; margin-top: 12px; }
      .nav__backdrop.is-open { display: block; position: fixed; inset: 0; z-index: 99; }
      .brand { position: relative; z-index: 102; }
    }
  `],
})
export class NavbarComponent {
  private router = inject(Router);

  scrolled = signal(false);
  open = signal(false);
  isInnerPage = signal(false);

  links = [
    { label: 'Home', path: '/', fragment: 'home' },
    { label: 'Services', path: '/', fragment: 'services' },
    { label: 'About', path: '/', fragment: 'about' },
    { label: 'Why Us', path: '/', fragment: 'why' },
    { label: 'Clients', path: '/', fragment: 'clients' },
    { label: 'Salon Hub', path: '/salon-hub', fragment: undefined },
    { label: 'SmartStock', path: '/smartstock-pos', fragment: undefined },
  ];

  constructor() {
    const sync = () => {
      const url = this.router.url.split('?')[0].split('#')[0];
      this.isInnerPage.set(url !== '/' && url.length > 1);
      this.close();
    };
    this.router.events.subscribe(sync);
    sync();
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 40);
  }

  @HostListener('window:resize')
  onResize() {
    if (typeof window !== 'undefined' && window.innerWidth > 1180 && this.open()) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.open()) this.close();
  }

  toggle() {
    this.setOpen(!this.open());
  }

  close() {
    this.setOpen(false);
  }

  private setOpen(value: boolean) {
    this.open.set(value);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = value ? 'hidden' : '';
    }
  }

  protected readonly company = COMPANY;
}
