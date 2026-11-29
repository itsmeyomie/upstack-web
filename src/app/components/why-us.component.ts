import { Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { FEATURES } from '../shared/site-data';

@Component({
  selector: 'app-why-us',
  standalone: true,
  imports: [IconComponent, RevealDirective],
  template: `
    <section class="section why" id="why">
      <div class="wrap">
        <div class="why__head">
          <span class="eyebrow" appReveal>Why choose us</span>
          <h2 class="section-title" appReveal [revealDelay]="60">How we work, <span class="accent">in plain terms.</span></h2>
        </div>

        <ol class="why__list">
          @for (f of features; track f.title; let i = $index) {
            <li class="why__item" appReveal [revealDelay]="i * 60">
              <span class="why__no">0{{ i + 1 }}</span>
              <span class="why__icon"><app-icon [name]="f.icon" [size]="22" /></span>
              <h3>{{ f.title }}</h3>
              <p>{{ f.description }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: [`
    .wrap { max-width: 1280px; margin: 0 auto; padding: 0 clamp(16px, 6vw, 96px); }
    .why__head { max-width: 720px; margin-bottom: 48px; }

    .why__list { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line);
      border-left: 1px solid var(--line); background: rgba(4, 7, 13, .5); backdrop-filter: blur(8px); }
    .why__item { position: relative; padding: 30px 26px 32px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line);
      transition: background .25s; }
    .why__item:hover { background: rgba(57, 181, 74, .06); }
    .why__no { position: absolute; top: 18px; right: 20px; font-family: var(--mono); font-size: .7rem; color: var(--muted); }
    .why__icon { display: inline-flex; width: 44px; height: 44px; align-items: center; justify-content: center;
      border: 1px solid var(--acc); color: var(--acc); margin-bottom: 20px; }
    .why__item h3 { font-size: 1.15rem; font-weight: 500; margin-bottom: 8px; }
    .why__item p { color: var(--muted); font-size: .94rem; }

    @media (max-width: 920px) { .why__list { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 560px) { .why__list { grid-template-columns: 1fr; } }
  `],
})
export class WhyUsComponent {
  protected readonly features = FEATURES;
}
