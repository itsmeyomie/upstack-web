import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { SeoService } from '../shared/seo.service';
import { COMPANY, getWhatsAppUrl } from '../shared/site-data';

const A = '/salonhub/';

interface Step { img: string; t: string; d: string; }

/** Real screens from the app, grouped by topic for the click-through demo. */
const TOPICS: Record<string, Step[]> = {
  Bookings: [
    { img: 'b_bookings', t: 'The calendar', d: 'Every day shows how many bookings it holds, with open hours right under the date.' },
    { img: 'b_bookings_list', t: 'Each booking at a glance', d: 'Client, service, stylist and what was paid up front. Change the stylist, take a payment, start or check out in one tap.' },
  ],
  Checkout: [
    { img: 'c_checkout_top', t: 'Start a checkout', d: 'Pick the client or a guest, then search the services. The bill builds as you add.' },
    { img: 'c_split_filled', t: 'Split the money fairly', d: 'Type what each person gets. The owner amount is the rest, shown straight away.' },
    { img: 'c_done', t: 'Sale recorded', d: 'One tap and the sale is saved. You can still correct the amounts later.' },
    { img: 'd_receipt', t: 'Receipt', d: 'Send the receipt as a PDF, on WhatsApp, or print it.' },
  ],
  'Staff pay': [
    { img: 'j_earnings', t: 'My earnings', d: 'Every stylist sees what they have earned this week and what is still to be paid.' },
    { img: 'j_earnings2', t: 'How the pay adds up', d: 'Each job adds to the total, so pay day has no arguments.' },
    { img: 'g_alerts', t: 'The owner is told', d: 'When pay is entered or changed at checkout, the owner gets an alert with the details.' },
  ],
  Team: [
    { img: 'f_team', t: 'Who is free', d: 'The team board shows who is free, in the chair or away right now.' },
    { img: 'f_team2', t: 'Away and days off', d: 'Staff mark themselves away for a few hours or off for days, and return with Back to work.' },
  ],
  Control: [
    { img: 'd_receipt', t: 'Fix a mistake', d: 'From any receipt, edit the amounts or move a late entry to the day it really happened.' },
    { img: 'e_date_filled', t: 'A reason is required', d: 'Every change needs a reason and is kept on record.' },
    { img: 'g_alerts', t: 'Owner alerts', d: 'The owner is told about every change, so nothing happens behind their back.' },
  ],
  More: [
    { img: 'h_more', t: 'Everything in one place', d: 'Front desk, checkout, receipts, debts, expenses, services, products, team and the school module.' },
    { img: 'h_reports', t: 'Reports', d: 'Sales, clients served, average spend and the sales trend.' },
    { img: 'i_clients', t: 'Clients', d: "Search by name or phone and see each client's history." },
  ],
};

const COLOURS = [
  { k: 'maroon', n: 'Classic maroon', bg: 'linear-gradient(135deg,#7b1e2e,#b23a50)' },
  { k: 'green', n: 'Fresh green', bg: 'linear-gradient(135deg,#1f8a3c,#4cd964)' },
  { k: 'pink', n: 'Pretty pink', bg: 'linear-gradient(135deg,#e0457b,#ff8fb1)' },
  { k: 'yellow', n: 'Sunny yellow', bg: 'linear-gradient(135deg,#f2b705,#ffd95a)' },
];

const FEATURES = [
  { t: 'Bookings that fill themselves', d: 'Clients book online. Walk-ins and the queue sit next to the calendar, so nobody is forgotten.' },
  { t: 'Checkout in seconds', d: 'Search a service, take cash or M-Pesa, and send the receipt by PDF, WhatsApp or print.' },
  { t: 'Fair staff pay', d: "Type each person's share at checkout. The owner gets the rest, and every job adds up in My earnings." },
  { t: 'Know who is free', d: 'See who is free, in the chair, away or off. Mark yourself away and come back in one tap.' },
  { t: 'Fix mistakes, keep control', d: 'Edit a sale or move a late entry to the right day. A reason is needed and the owner is told.' },
  { t: 'Reports and debts', d: 'Takings, busy hours, who owes what, client history and a school module for training academies.' },
];

const HERO_SHOTS = ['a_dashboard', 'f_team', 'c_split_filled', 'd_receipt'];

@Component({
  selector: 'app-salon-hub',
  standalone: true,
  imports: [RouterLink, IconComponent, RevealDirective],
  template: `
    <section class="hero">
      <div class="wrap hero__grid">
        <div>
          <nav class="crumbs" appReveal aria-label="Breadcrumb">
            <a routerLink="/">Home</a> / <a routerLink="/" fragment="apps">Apps</a> / <span>Salon Hub</span>
          </nav>
          <span class="eyebrow" appReveal [revealDelay]="40">Layer 03 · Software · Salon management app</span>
          <h1 class="title" appReveal [revealDelay]="80">Run your whole salon <span>from your phone.</span></h1>
          <p class="lead" appReveal [revealDelay]="140">
            Bookings, checkout, fair staff pay, who is free, and reports. Everything a salon owner needs in one app,
            on Android and on the web.
          </p>
          <div class="actions" appReveal [revealDelay]="200">
            <a class="btn btn-primary" [href]="apk" download="SalonHub-Demo.apk">
              Download the demo app <app-icon name="arrow" [size]="16" />
            </a>
            <a class="btn btn-ghost" href="#demo" (click)="jump($event, 'demo')">Click through</a>
            <a class="btn btn-ghost" href="#request" (click)="jump($event, 'request')">Request a live demo</a>
          </div>
          <ul class="chips" appReveal [revealDelay]="260">
            <li>Bookings</li><li>M-Pesa &amp; cash</li><li>Receipts on WhatsApp</li><li>Staff pay</li><li>School module</li>
          </ul>
        </div>
        <div class="phone phone--hero" appReveal [revealDelay]="120" aria-label="Salon Hub on a phone">
          @for (s of heroShots; track s; let i = $index) {
            <img [src]="shot(s)" [class.on]="i === heroIdx()" alt="Salon Hub screen" />
          }
        </div>
      </div>
    </section>

    <section class="section" id="video">
      <div class="wrap two">
        <div class="video panel" appReveal>
          <video controls preload="metadata" playsinline [poster]="asset('poster.jpg')">
            <source [src]="asset('salon-hub-promo.mp4')" type="video/mp4" />
            Your browser cannot play this video.
          </video>
        </div>
        <div appReveal [revealDelay]="80">
          <span class="eyebrow">See it in 1 minute</span>
          <h2 class="section-title">Watch how <span class="accent">Salon Hub</span> works</h2>
          <p class="text">A quick tour of the real app: booking a client, checking out, splitting the money fairly,
            seeing who is free, and fixing a mistake with a reason.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <span class="eyebrow" appReveal>What you get</span>
        <h2 class="section-title" appReveal [revealDelay]="60">Everything your salon <span class="accent">needs every day.</span></h2>
        <ol class="grid">
          @for (f of features; track f.t; let i = $index) {
            <li class="cell" appReveal [revealDelay]="i * 60">
              <span class="cell__no">0{{ i + 1 }}</span>
              <h3>{{ f.t }}</h3>
              <p>{{ f.d }}</p>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="section" id="demo">
      <div class="wrap two">
        <div appReveal>
          <span class="eyebrow">Try the demo</span>
          <h2 class="section-title">Click through <span class="accent">the real app</span></h2>
          <p class="text">These are real screens from the app. Pick a topic and step through it.</p>
          <div class="tabs" role="tablist">
            @for (n of topicNames; track n) {
              <button type="button" role="tab" class="tab" [class.on]="n === topic()" [attr.aria-selected]="n === topic()"
                (click)="pickTopic(n)">{{ n }}</button>
            }
          </div>
          <div class="step" aria-live="polite">
            <span class="step__no">{{ topic() }} · 0{{ step() + 1 }}/0{{ steps().length }}</span>
            <h3>{{ current().t }}</h3>
            <p>{{ current().d }}</p>
          </div>
          <div class="stepper">
            <button type="button" class="nbtn" (click)="move(-1)" aria-label="Previous screen">‹</button>
            <div class="dots">
              @for (s of steps(); track $index; let i = $index) { <span [class.on]="i === step()"></span> }
            </div>
            <button type="button" class="nbtn" (click)="move(1)" aria-label="Next screen">›</button>
          </div>
        </div>
        <div class="phone" appReveal [revealDelay]="80">
          @for (k of demoShots; track k) { <img [src]="shot(k)" [class.on]="k === current().img" alt="" /> }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap two">
        <div appReveal>
          <span class="eyebrow">Make it yours</span>
          <h2 class="section-title">Your salon, <span class="accent">your colours</span></h2>
          <p class="text">Choose the look that fits your brand: classic maroon, fresh green, pretty pink or sunny yellow.</p>
          <div class="swatches">
            @for (c of colours; track c.k; let i = $index) {
              <button type="button" [style.background]="c.bg" [class.on]="i === colour()" [attr.aria-label]="c.n"
                (click)="pickColour(i)"></button>
            }
          </div>
          <p class="swatch-name">{{ colours[colour()].n }}{{ colour() === 0 ? ' (default)' : '' }}</p>
        </div>
        <div class="phone" appReveal [revealDelay]="80">
          @for (c of colours; track c.k; let i = $index) {
            <img [src]="shot('k_colour_' + c.k)" [class.on]="i === colour()" alt="" />
          }
        </div>
      </div>
    </section>

    <section class="section" id="app">
      <div class="wrap">
        <div class="download panel" appReveal>
          <div>
            <span class="eyebrow">Try it yourself</span>
            <h2 class="section-title">Download the <span class="accent">demo app</span></h2>
            <p class="text">The real app on your own Android phone, filled with a sample salon (Glow Studio). Tap a role
              on the sign-in screen and explore. Nothing you do affects a real business, and no real money moves.</p>
            <div class="actions">
              <a class="btn btn-primary" [href]="apk" download="SalonHub-Demo.apk">
                Download for Android <app-icon name="arrow" [size]="16" />
              </a>
              <span class="meta">Android 7+ · about 9 MB · free</span>
            </div>
          </div>
          <ol class="install">
            <li><span>01</span><div><strong>Download</strong> Open this page on your Android phone and tap the button. Allow downloads from this site if asked.</div></li>
            <li><span>02</span><div><strong>Install</strong> Open the file. If Android says "install unknown apps", tap Settings, allow it for your browser, then tap Install.</div></li>
            <li><span>03</span><div><strong>Try it</strong> Open Salon Hub, tap Owner (or Stylist, Reception) on the sign-in screen, and explore.</div></li>
          </ol>
        </div>
        <p class="note">The demo data is sample data and is reset from time to time. On an iPhone? Request a live demo below and we will show you on a call.</p>
      </div>
    </section>

    <section class="section" id="request">
      <div class="wrap two">
        <div appReveal>
          <span class="eyebrow">Request a demo</span>
          <h2 class="section-title">See it with <span class="accent">your own salon</span></h2>
          <p class="text">Tell us a little about your salon. We will show you the app, answer your questions and set it up
            with your services, staff and colours. No payment is needed to ask for a demo.</p>
        </div>
        <form class="form panel" appReveal [revealDelay]="80" (submit)="$event.preventDefault(); sendWhatsApp()" novalidate>
          <div class="row">
            <label>Your name *<input #n autocomplete="name" (input)="form.name = n.value" /></label>
            <label>Salon name *<input #sa autocomplete="organization" (input)="form.salon = sa.value" /></label>
          </div>
          <div class="row">
            <label>Phone / WhatsApp *<input #p type="tel" autocomplete="tel" placeholder="07xx xxx xxx" (input)="form.phone = p.value" /></label>
            <label>Email (optional)<input #e type="email" autocomplete="email" (input)="form.email = e.value" /></label>
          </div>
          <div class="row">
            <label>People who work there
              <select #st (change)="form.staff = st.value"><option>1 to 3</option><option>4 to 10</option><option>11 to 25</option><option>More than 25</option></select>
            </label>
            <label>Best time for the demo
              <select #w (change)="form.when = w.value"><option>Morning</option><option>Afternoon</option><option>Evening</option><option>Any time</option></select>
            </label>
          </div>
          <label>Anything you want us to show? (optional)
            <textarea #m rows="3" placeholder="e.g. staff pay, M-Pesa, school module" (input)="form.msg = m.value"></textarea>
          </label>
          @if (error()) { <p class="err" role="alert">{{ error() }}</p> }
          <button type="submit" class="btn btn-whatsapp"><app-icon name="whatsapp" [size]="16" /> Send on WhatsApp</button>
          <p class="note">Your details are only used to contact you about the demo.</p>
        </form>
      </div>
    </section>
  `,
  styles: [`
    .wrap { max-width: 1280px; margin: 0 auto; padding: 0 clamp(16px, 6vw, 96px); }
    .hero { min-height: 92vh; display: flex; align-items: center; padding: 130px 0 60px; }
    .hero > .wrap { width: 100%; }
    .hero__grid, .two { display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(32px, 6vw, 80px); align-items: center; }
    .crumbs { font-family: var(--mono); font-size: .7rem; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin-bottom: 22px; }
    .crumbs a:hover { color: var(--ink); }
    .crumbs span { color: var(--ink-2); }
    .title { font-size: clamp(2.6rem, 6.6vw, 6rem); line-height: .94; letter-spacing: -.05em; max-width: 12ch; }
    .title span { color: var(--acc); }
    .lead { margin-top: 22px; max-width: 46ch; color: var(--ink-2); font-size: clamp(1rem, 1.3vw, 1.15rem); }
    .actions { margin-top: 32px; display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }
    .chips { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; margin-top: 26px; }
    .chips li { font-family: var(--mono); font-size: .68rem; letter-spacing: .08em; text-transform: uppercase;
      color: var(--muted); border: 1px solid var(--line); padding: 6px 10px; }
    .text { color: var(--ink-2); font-size: 1.04rem; max-width: 52ch; }
    .note { color: var(--muted); font-size: .86rem; margin-top: 16px; }

    .phone { position: relative; width: min(300px, 100%); aspect-ratio: 380 / 694; margin-inline: auto; border-radius: 36px;
      border: 7px solid #142235; background: #faf6f0; overflow: hidden;
      box-shadow: 0 40px 90px rgba(0,0,0,.6), 0 0 0 1px rgba(57,181,74,.35), 0 0 60px rgba(57,181,74,.12); }
    .phone::before { content: ''; position: absolute; left: 50%; top: 8px; width: 34%; height: 16px; transform: translateX(-50%);
      border-radius: 10px; background: #0b1220; z-index: 3; }
    .phone img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; opacity: 0; transition: opacity .45s; }
    .phone img.on { opacity: 1; }
    .phone--hero { width: min(330px, 100%); }

    .video { max-width: 360px; margin-inline: auto; overflow: hidden; }
    .video video { display: block; width: 100%; aspect-ratio: 9 / 16; background: #000; }

    .grid { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 40px;
      border-top: 1px solid var(--line); border-left: 1px solid var(--line); background: rgba(4,7,13,.5); backdrop-filter: blur(8px); }
    .cell { position: relative; padding: 28px 24px 30px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
    .cell__no, .step__no { font-family: var(--mono); font-size: .7rem; color: var(--acc); }
    .cell h3 { font-size: 1.12rem; font-weight: 500; margin: 14px 0 8px; }
    .cell p { color: var(--muted); font-size: .94rem; }

    .tabs { display: flex; flex-wrap: wrap; gap: 0; margin: 26px 0 18px; border: 1px solid var(--line); width: fit-content; max-width: 100%; }
    .tab { padding: 10px 14px; color: var(--muted); font-family: var(--mono); font-size: .72rem; letter-spacing: .08em;
      text-transform: uppercase; border-right: 1px solid var(--line); transition: background .2s, color .2s; }
    .tab:last-child { border-right: 0; }
    .tab.on { background: rgba(57,181,74,.14); color: var(--acc); }
    .step { min-height: 128px; }
    .step h3 { font-size: 1.5rem; margin: 8px 0; }
    .step p { color: var(--ink-2); max-width: 46ch; }
    .stepper { display: flex; align-items: center; gap: 14px; margin-top: 16px; }
    .nbtn { width: 44px; height: 44px; border: 1px solid var(--line-2); color: var(--ink); font-size: 1.3rem; }
    .nbtn:hover { border-color: var(--acc); color: var(--acc); }
    .dots { display: flex; gap: 6px; }
    .dots span { width: 18px; height: 3px; background: var(--line-2); }
    .dots span.on { background: var(--acc); }

    .swatches { display: flex; gap: 14px; margin: 24px 0 10px; }
    .swatches button { width: 54px; height: 54px; border: 2px solid transparent; outline: 1px solid var(--line); outline-offset: 3px; transition: transform .15s; }
    .swatches button.on { border-color: #fff; outline-color: var(--acc); transform: scale(1.08); }
    .swatch-name { font-family: var(--mono); font-size: .8rem; letter-spacing: .08em; text-transform: uppercase; color: var(--ink); }

    .download { display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(24px, 4vw, 56px); padding: clamp(24px, 4vw, 48px); }
    .meta { font-family: var(--mono); font-size: .72rem; color: var(--muted); }
    .install { list-style: none; border-top: 1px solid var(--line); align-self: center; }
    .install li { display: flex; gap: 16px; padding: 16px 0; border-bottom: 1px solid var(--line); color: var(--ink-2); font-size: .94rem; }
    .install li span { font-family: var(--mono); color: var(--acc); font-size: .8rem; padding-top: 2px; }
    .install strong { display: block; color: var(--ink); font-weight: 500; margin-bottom: 2px; }

    .form { display: grid; gap: 16px; padding: clamp(22px, 3vw, 36px); }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form label { display: grid; gap: 7px; font-family: var(--mono); font-size: .66rem; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
    .form input, .form select, .form textarea { font: inherit; font-family: var(--display); font-size: 1rem; letter-spacing: 0; text-transform: none;
      color: var(--ink); background: rgba(232,238,246,.04); border: 1px solid var(--line-2); border-radius: 0; padding: 12px 14px; }
    .form select option { background: #0a1220; }
    .form input:focus, .form select:focus, .form textarea:focus { outline: none; border-color: var(--acc); }
    .form .btn { justify-self: start; }
    .err { color: #ff7a7a; font-size: .88rem; }

    @media (max-width: 900px) {
      .hero__grid, .two, .download { grid-template-columns: 1fr; }
      .hero { min-height: 0; }
      .phone { width: min(250px, 70vw); }
      .grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 560px) { .row { grid-template-columns: 1fr; } .form .btn { width: 100%; } }
  `],
})
export class SalonHubComponent implements OnInit, OnDestroy {
  private seo = inject(SeoService);

  protected readonly apk = A + 'SalonHub-Demo.apk';
  protected readonly heroShots = HERO_SHOTS;
  protected readonly features = FEATURES;
  protected readonly colours = COLOURS;
  protected readonly topicNames = Object.keys(TOPICS);
  protected readonly demoShots = [...new Set(Object.values(TOPICS).flat().map((s) => s.img))];

  readonly heroIdx = signal(0);
  readonly topic = signal(this.topicNames[0]);
  readonly step = signal(0);
  readonly steps = computed(() => TOPICS[this.topic()]);
  readonly current = computed(() => this.steps()[this.step()]);
  readonly colour = signal(0);
  readonly error = signal('');

  protected form = { name: '', salon: '', phone: '', email: '', staff: '1 to 3', when: 'Morning', msg: '' };

  private timers: ReturnType<typeof setInterval>[] = [];
  private autoColour = true;

  asset(file: string): string { return A + file; }
  shot(key: string): string { return A + key + '.jpg'; }

  ngOnInit(): void {
    this.seo.update({
      title: 'Salon Hub — salon management app by Upstack Kenya',
      description: 'Bookings, checkout, fair staff pay, team and reports in one app for your salon. Watch the video, try the demo app, or request a live demo.',
      path: '/salon-hub',
      image: '/salonhub/poster.jpg',
    });
    if (typeof window === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.timers.push(setInterval(() => this.heroIdx.update((i) => (i + 1) % HERO_SHOTS.length), 2600));
    this.timers.push(setInterval(() => {
      if (this.autoColour && !document.hidden) this.colour.update((i) => (i + 1) % COLOURS.length);
    }, 2800));
  }

  ngOnDestroy(): void { this.timers.forEach(clearInterval); }

  jump(e: Event, id: string): void {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  pickTopic(n: string): void { this.topic.set(n); this.step.set(0); }

  move(d: number): void {
    const names = this.topicNames;
    let t = this.topic(), s = this.step() + d;
    if (s >= TOPICS[t].length) { t = names[(names.indexOf(t) + 1) % names.length]; s = 0; }
    if (s < 0) { t = names[(names.indexOf(t) + names.length - 1) % names.length]; s = TOPICS[t].length - 1; }
    this.topic.set(t); this.step.set(s);
  }

  pickColour(i: number): void { this.autoColour = false; this.colour.set(i); }

  sendWhatsApp(): void {
    const f = this.form;
    const name = f.name.trim(), salon = f.salon.trim(), phone = f.phone.trim();
    if (!name || !salon || !phone) { this.error.set('Please fill in your name, salon name and phone number.'); return; }
    if (phone.replace(/\D/g, '').length < 9) { this.error.set('Please enter a valid phone number.'); return; }
    this.error.set('');
    const lines = ['Hello Upstack, I would like a demo of Salon Hub.', '', `Name: ${name}`, `Salon: ${salon}`, `Phone: ${phone}`];
    if (f.email.trim()) lines.push(`Email: ${f.email.trim()}`);
    lines.push(`People who work there: ${f.staff}`, `Best time: ${f.when}`);
    if (f.msg.trim()) lines.push(`Notes: ${f.msg.trim()}`);
    window.open(getWhatsAppUrl(lines.join('\n')), '_blank', 'noopener');
  }

  protected readonly company = COMPANY;
}
