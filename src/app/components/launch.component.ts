import { Component, HostListener, OnDestroy, ElementRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { SceneService } from '../shared/scene.service';
import { getWhatsAppUrl } from '../shared/site-data';

/**
 * A mostly empty, full-height section near the end of the homepage.
 * Scrolling into it tells the 3D scene to launch the rocket off the stack;
 * scrolling back above it brings the rocket in to land again.
 */
@Component({
  selector: 'app-launch',
  standalone: true,
  imports: [RouterLink, IconComponent, RevealDirective],
  template: `
    <section class="launch" id="launch">
      <div class="wrap">
        <div class="status" appReveal>
          <span class="dot" [class.dot--live]="launched()"></span>
          {{ launched() ? 'Liftoff confirmed' : 'All layers go for launch' }}
        </div>
        <h2 class="title" appReveal [revealDelay]="60">
          Ready for <span>liftoff?</span>
        </h2>
        <p class="lead" appReveal [revealDelay]="120">
          Tell us where you want your business to go. We build and run the stack that gets you there.
        </p>
        <div class="actions" appReveal [revealDelay]="180">
          <a class="btn btn-primary" routerLink="/" fragment="contact">Start a project <app-icon name="arrow" [size]="16" /></a>
          <a class="btn btn-whatsapp" [href]="whatsappUrl" target="_blank" rel="noopener noreferrer">
            <app-icon name="whatsapp" [size]="16" /> WhatsApp us
          </a>
        </div>
        <dl class="telemetry" appReveal [revealDelay]="240" aria-hidden="true">
          <div><dt>Vehicle</dt><dd>UPSTACK-1</dd></div>
          <div><dt>Pad</dt><dd>Layer 04 · Nairobi</dd></div>
          <div><dt>Status</dt><dd [class.go]="launched()">{{ launched() ? 'ASCENDING' : 'HOLD · T−3' }}</dd></div>
        </dl>
      </div>
    </section>
  `,
  styles: [`
    .launch { min-height: 120vh; display: flex; align-items: center; padding: 120px 0; }
    .wrap { width: 100%; max-width: 1280px; margin: 0 auto; padding: 0 clamp(16px, 6vw, 96px); }
    .status { display: inline-flex; align-items: center; gap: 10px; font-family: var(--mono); font-size: .72rem;
      letter-spacing: .14em; text-transform: uppercase; color: var(--muted); margin-bottom: 22px; }
    .dot { width: 8px; height: 8px; background: #f5b83d; box-shadow: 0 0 10px #f5b83d; }
    .dot--live { background: var(--acc); box-shadow: 0 0 12px var(--acc); }
    .title { font-size: clamp(3rem, 9vw, 8rem); line-height: .9; letter-spacing: -.05em; max-width: 9ch; }
    .title span { color: var(--acc); }
    .lead { margin-top: 24px; max-width: 40ch; color: var(--ink-2); font-size: clamp(1rem, 1.4vw, 1.2rem); }
    .actions { margin-top: 34px; display: flex; flex-wrap: wrap; gap: 14px; }
    .telemetry { margin-top: 56px; display: flex; flex-wrap: wrap; gap: 0; border-top: 1px solid var(--line); max-width: 560px; }
    .telemetry div { flex: 1 1 150px; padding: 14px 18px 0 0; }
    .telemetry dt { font-family: var(--mono); font-size: .64rem; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
    .telemetry dd { font-family: var(--mono); font-size: .86rem; color: var(--ink); margin-top: 4px; }
    .telemetry dd.go { color: var(--acc); }
  `],
})
export class LaunchComponent implements OnDestroy {
  private scene = inject(SceneService);
  private host = inject(ElementRef<HTMLElement>);

  readonly launched = signal(false);
  protected readonly whatsappUrl = getWhatsAppUrl('Hello Upstack, I would like to start a project.');

  @HostListener('window:scroll')
  @HostListener('window:resize')
  check(): void {
    if (typeof window === 'undefined') return;
    const top = (this.host.nativeElement as HTMLElement).getBoundingClientRect().top;
    // Launch once the section's top passes 40% of the screen; stays launched below it.
    const go = top < innerHeight * 0.4;
    if (go !== this.launched()) {
      this.launched.set(go);
      this.scene.launch.set(go);
    }
  }

  ngOnDestroy(): void {
    this.scene.launch.set(false);
  }
}
