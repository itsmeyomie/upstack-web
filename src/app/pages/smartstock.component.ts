import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { SeoService } from '../shared/seo.service';
import { COMPANY, getWhatsAppUrl } from '../shared/site-data';

/** Files live in public/smartstock/ (media, APK, flyer). Prices and trial days come from public/smartstock/config.js. */
const A = '/smartstock/';

interface SmartStockConfig {
  whatsapp: string;
  trialDays: number;
  prices: Record<string, number>;
  testimonials: { name: string; shop?: string; quote: string; photo?: string }[];
  message: string;
}

/** Used until config.js has loaded (and if it ever fails to load). Keep in step with config.js. */
const DEFAULTS: SmartStockConfig = {
  whatsapp: '254700133757',
  trialDays: 7,
  prices: { MONTHLY: 1000, QUARTERLY: 2700, SEMIANNUAL: 5400, YEARLY: 10000, LIFETIME: 25000 },
  testimonials: [],
  message: 'Hello Upstack Kenya, I would like a demo of SmartStock POS for my shop.',
};

const AUDIENCES = [
  { k: 'chemist', tab: 'Chemists', title: 'Chemists and pharmacies',
    text: 'Fast-moving products, small prices and customers who want to be served quickly. SmartStock shows what is running low before a customer walks away.',
    pts: ['See low-stock items so you reorder in time', 'Record every sale by cash, M-Pesa or credit', 'Know the profit on each product', 'Staff get logins, only you change prices and settings'] },
  { k: 'mini', tab: 'Mini shops', title: 'Mini shops and supermarkets',
    text: 'Hundreds of small sales a day and customers who take goods on credit. Keep the till, the shelves and the debts in one place.',
    pts: ['Sell in seconds, with cash, M-Pesa or credit', 'Track who owes you and for how long', 'See your best sellers and slow movers', 'Works even when the internet is down'] },
  { k: 'hardware', tab: 'Hardware', title: 'Hardware and building supplies',
    text: 'Large items, contractors on account and stock that must never run out on a job. See stock levels and credit balances at a glance.',
    pts: ['Keep contractors and regular buyers on credit', 'Watch fast items like cement and nails', 'Record expenses such as transport and rent', 'See real profit, not just sales'] },
  { k: 'agrovet', tab: 'Agrovets', title: 'Agrovets and farm suppliers',
    text: 'Seasonal demand, bulk bags and farmers who pay after harvest. Plan your stock for the season and keep a clear record of who owes you.',
    pts: ['Farmers on credit with limits you control', 'See which seeds, feeds and fertilizers sell most', 'Low-stock warnings before planting season', 'Daily and monthly reports on your phone'] },
];

const SCREENS = [
  { n: 'dashboard', l: "Today's numbers" },
  { n: 'pos-cart', l: 'Selling' },
  { n: 'inventory', l: 'Stock' },
  { n: 'credit', l: 'Who owes you' },
];

const STATS = [
  { v: '100%', t: 'Works offline', d: 'Sell, add stock and record credit with no internet at all.' },
  { v: '4', t: 'Staff roles', d: 'Owner, manager, cashier and stock controller, each with their own access.' },
  { v: '14', t: 'Cloud backups', d: 'The newest 14 encrypted backups of your shop are kept safe for you.' },
];

const FEATURES = [
  { t: 'Know your stock', d: 'See what you have, what is running low and what is not moving, before it costs you money.' },
  { t: 'Fast till', d: 'Sell in seconds with cash, M-Pesa or credit, then print or share the receipt.' },
  { t: 'Who owes you', d: "Every credit sale stays on the customer's account. Record repayments and never forget a debt." },
  { t: 'See your profit', d: 'Daily, weekly and monthly reports with best sellers and real profit after expenses.' },
  { t: 'Your team', d: 'Give each employee their own login. Cashiers sell, managers see reports, only you change settings.' },
  { t: 'Never lose data', d: 'Encrypted backups to the cloud. Lose your phone, get a new one, and restore everything.' },
];

const PLANS = [
  { key: '', name: 'Free trial', tag: 'Start here', per: 'trial', cta: 'Start trial' },
  { key: 'MONTHLY', name: 'Monthly', tag: '', per: 'per month', months: 1, cta: 'Choose' },
  { key: 'QUARTERLY', name: 'Quarterly', tag: 'Popular', per: '3 months', months: 3, cta: 'Choose', pop: true },
  { key: 'SEMIANNUAL', name: '6 months', tag: '', per: '6 months', months: 6, cta: 'Choose' },
  { key: 'YEARLY', name: 'Yearly', tag: 'Best value', per: '12 months', months: 12, cta: 'Choose' },
  { key: 'LIFETIME', name: 'Lifetime', tag: 'Pay once', per: 'use it forever', cta: 'Choose' },
];

const FAQ = [
  { q: 'Does it need the internet?', a: 'No. Selling works fully offline. The internet is only used to check your licence, back up to the cloud and reset a forgotten password.' },
  { q: 'What if I lose my phone?', a: 'Your data is backed up in encrypted form. We give you a new activation code, you install the app on the new phone and restore everything with your recovery password.' },
  { q: 'Can my employees use it?', a: 'Yes. Each person gets their own login. Cashiers can only sell, managers see reports, and only you control settings.' },
  { q: 'Can I take M-Pesa?', a: "You can record M-Pesa payments on every sale. Automatic payment prompts on the customer's phone are coming." },
  { q: 'What happens if I stop paying?', a: 'The app locks until you renew. Your data stays safe, and once you pay it opens again within seconds.' },
];

@Component({
  selector: 'app-smartstock',
  standalone: true,
  imports: [RouterLink, IconComponent, RevealDirective],
  template: `
    <section class="hero">
      <div class="wrap hero__grid">
        <div>
          <nav class="crumbs" appReveal aria-label="Breadcrumb">
            <a routerLink="/">Home</a> / <a routerLink="/" fragment="apps">Apps</a> / <span>SmartStock POS</span>
          </nav>
          <div class="product" appReveal [revealDelay]="40">
            <img [src]="a('logo.png')" alt="SmartStock POS app icon" width="44" height="44" />
            <span class="eyebrow">Layer 03 · Software · Shop point of sale</span>
          </div>
          <h1 class="title" appReveal [revealDelay]="80">Run your shop <span>every day.</span></h1>
          <p class="lead" appReveal [revealDelay]="140">
            Stock, sales, credit and profit in one Android app. Works without internet, built for shops in Kenya.
          </p>
          <div class="actions" appReveal [revealDelay]="200">
            <a class="btn btn-primary" [href]="wa()" target="_blank" rel="noopener noreferrer">Get a demo <app-icon name="arrow" [size]="16" /></a>
            <a class="btn btn-ghost" href="#features" (click)="jump($event, 'features')">See how it works</a>
          </div>
          <dl class="proof" appReveal [revealDelay]="260">
            <div><dt>{{ cfg().trialDays }} days</dt><dd>free trial</dd></div>
            <div><dt>Offline</dt><dd>keeps selling</dd></div>
            <div><dt>KES</dt><dd>made for Kenya</dd></div>
          </dl>
        </div>
        <div class="duo" appReveal [revealDelay]="120" aria-hidden="true">
          <div class="dev dev--b"><img [src]="m('mini-pos-cart')" alt="" /></div>
          <div class="dev dev--a"><img [src]="m('mini-dashboard')" alt="" /></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <div appReveal>
          <span class="eyebrow">Numbers that matter</span>
          <h2 class="section-title">No big claims, <span class="accent">just facts.</span></h2>
          <p class="text">These are the things the app does for every shop, every day.</p>
        </div>
        <div class="stats" appReveal [revealDelay]="80">
          @for (s of stats; track s.t) {
            <div class="stat"><b>{{ s.v }}</b><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
          }
        </div>
      </div>
    </section>

    <section class="section" id="features">
      <div class="wrap">
        <span class="eyebrow" appReveal>What you get</span>
        <h2 class="section-title" appReveal [revealDelay]="60">Everything you need, <span class="accent">one app.</span></h2>
        <p class="text" appReveal [revealDelay]="100">Replace the exercise book, the calculator and the guessing.</p>
        <ol class="grid">
          @for (f of features; track f.t; let i = $index) {
            <li class="cell" appReveal [revealDelay]="i * 60"><span class="no">0{{ i + 1 }}</span><h3>{{ f.t }}</h3><p>{{ f.d }}</p></li>
          }
        </ol>
      </div>
    </section>

    <section class="section" id="who">
      <div class="wrap">
        <span class="eyebrow" appReveal>Who it is for</span>
        <h2 class="section-title" appReveal [revealDelay]="60">Made for <span class="accent">shops like yours.</span></h2>
        <p class="text" appReveal [revealDelay]="100">Pick your type of business to see the real app working with a shop like yours.</p>
        <div class="tabs" role="tablist" appReveal [revealDelay]="140">
          @for (x of audiences; track x.k) {
            <button type="button" role="tab" class="tab" [class.on]="x.k === aud().k" [attr.aria-selected]="x.k === aud().k"
              (click)="audKey.set(x.k)">{{ x.tab }}</button>
          }
        </div>
        <div class="aud panel">
          <div>
            <h3>{{ aud().title }}</h3>
            <p class="text">{{ aud().text }}</p>
            <ul class="ticks">
              @for (p of aud().pts; track p) { <li><app-icon name="check" [size]="16" /> {{ p }}</li> }
            </ul>
            <a class="btn btn-primary" [href]="wa()" target="_blank" rel="noopener noreferrer">Try it free <app-icon name="arrow" [size]="16" /></a>
          </div>
          <div class="shots">
            @for (s of screens; track s.n) {
              <figure><div class="dev dev--sm"><img [src]="m(aud().k + '-' + s.n)" [alt]="aud().title + ': ' + s.l" loading="lazy" /></div>
                <figcaption>{{ s.l }}</figcaption></figure>
            }
          </div>
        </div>
        <p class="also">Also great for: Cosmetics and salons · Wholesalers · Electronics and phones · Stationery · Butcheries · Spare parts · Boutiques</p>
        <p class="note">Screens show the real app with sample shop data.</p>
      </div>
    </section>

    <section class="section" id="demo">
      <div class="wrap split">
        <div appReveal>
          <span class="eyebrow">See it in 30 seconds</span>
          <h2 class="section-title">A real recording of <span class="accent">SmartStock POS</span></h2>
          <ul class="ticks">
            <li><app-icon name="check" [size]="16" /> Check today's sales and profit the moment you open it</li>
            <li><app-icon name="check" [size]="16" /> Add items and take cash, M-Pesa or credit</li>
            <li><app-icon name="check" [size]="16" /> See which customers owe you, and how much</li>
            <li><app-icon name="check" [size]="16" /> Get warned about low stock before you run out</li>
          </ul>
        </div>
        <div class="video" appReveal [revealDelay]="80">
          <video controls playsinline preload="metadata" [poster]="m('demo-poster')">
            <source [src]="a('media/demo.mp4')" type="video/mp4" />Your browser cannot play this video.
          </video>
        </div>
      </div>
    </section>

    <section class="section" id="connect">
      <div class="wrap">
        <span class="eyebrow" appReveal>Printing, M-Pesa, KRA</span>
        <h2 class="section-title" appReveal [revealDelay]="60">Print, get paid, <span class="accent">stay compliant.</span></h2>
        <p class="text" appReveal [revealDelay]="100">What works today, and what is coming next. We tell you straight.</p>
        <div class="trio">
          <article class="panel card" appReveal>
            <span class="status ok">Available now</span>
            <h3>Bluetooth receipt printing</h3>
            <p>Pair a Bluetooth thermal printer once, print after every sale, and reprint or share any past receipt.</p>
            <div class="pair">
              <div class="dev dev--crop"><img [src]="m('printer-settings')" alt="Printer settings" loading="lazy" style="object-position:bottom" /></div>
              <div class="dev dev--crop"><img [src]="m('receipts-list')" alt="Past receipts" loading="lazy" /></div>
            </div>
          </article>
          <article class="panel card" appReveal [revealDelay]="60">
            <span class="status ok">Available now</span>
            <h3>M-Pesa payments</h3>
            <p>Take M-Pesa on any sale and record the code. Split one bill between cash, M-Pesa and credit.</p>
            <div class="pair pair--one"><div class="dev dev--crop"><img [src]="m('mpesa-pay')" alt="M-Pesa checkout" loading="lazy" style="object-position:bottom" /></div></div>
            <p class="soon"><b>Coming soon:</b> an automatic M-Pesa prompt on the customer's phone.</p>
          </article>
          <article class="panel card" appReveal [revealDelay]="120">
            <span class="status wait">Coming soon</span>
            <h3>KRA eTIMS</h3>
            <p>Today SmartStock gives ordinary receipts, which are not KRA fiscal invoices. eTIMS is on our roadmap, and your
              products already carry a tax category so you are ready when it arrives.</p>
            <div class="dev-note"><b>In development</b>We will announce it here once it is live and approved.</div>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <span class="eyebrow" appReveal>How to start</span>
        <h2 class="section-title" appReveal [revealDelay]="60">Start in <span class="accent">three steps.</span></h2>
        <ol class="grid">
          <li class="cell" appReveal><span class="no">01</span><h3>Message us</h3><p>Tell us about your shop on WhatsApp. We set up your account.</p></li>
          <li class="cell" appReveal [revealDelay]="60"><span class="no">02</span><h3>Install and activate</h3><p>We send you the app and a short code. Enter it once and you are in.</p></li>
          <li class="cell" appReveal [revealDelay]="120"><span class="no">03</span><h3>Add stock and sell</h3><p>Add your products, make your first sale and see your profit the same day.</p></li>
        </ol>
      </div>
    </section>

    <section class="section" id="pricing">
      <div class="wrap">
        <span class="eyebrow" appReveal>Pricing</span>
        <h2 class="section-title" appReveal [revealDelay]="60">Simple <span class="accent">pricing.</span></h2>
        <p class="text" appReveal [revealDelay]="100">Try it free, then pay only for the time you need.</p>
        <div class="prices">
          @for (p of plans; track p.name; let i = $index) {
            <div class="plan panel" [class.plan--pop]="p.pop" appReveal [revealDelay]="i * 50">
              <span class="plan__tag">{{ p.tag }}</span>
              <h3>{{ p.name }}</h3>
              <b class="plan__amt">{{ price(p.key) }}</b>
              <span class="plan__per">{{ p.key ? p.per : cfg().trialDays + ' days' }}</span>
              <span class="plan__save">{{ save(p.key, p.months) }}</span>
              <ul><li>All features</li><li>{{ p.key ? 'Cloud backup' : 'No card needed' }}</li></ul>
              <a class="btn" [class.btn-primary]="p.pop" [class.btn-ghost]="!p.pop" [href]="wa()" target="_blank" rel="noopener noreferrer">{{ p.cta }}</a>
            </div>
          }
        </div>
      </div>
    </section>

    @if (stories().length) {
      <section class="section">
        <div class="wrap">
          <span class="eyebrow">Shop owners</span>
          <h2 class="section-title">What shop owners <span class="accent">say</span></h2>
          <div class="trio">
            @for (t of stories(); track t.name) {
              <figure class="panel card"><blockquote>“{{ t.quote }}”</blockquote>
                <figcaption><b>{{ t.name }}</b>{{ t.shop }}</figcaption></figure>
            }
          </div>
        </div>
      </section>
    }

    <section class="section" id="app">
      <div class="wrap split">
        <div appReveal>
          <span class="eyebrow">Get the app</span>
          <h2 class="section-title">Download <span class="accent">SmartStock POS</span></h2>
          <p class="text">An Android app. Download it, then enter the activation code we give you. Message us for a free trial code.</p>
          <ol class="install">
            <li><span>01</span>Download the app file below on your Android phone</li>
            <li><span>02</span>If asked, allow installing from this source</li>
            <li><span>03</span>Open SmartStock and type your activation code</li>
            <li><span>04</span>Sign in and add your first products</li>
          </ol>
          <div class="actions">
            <a class="btn btn-primary" [href]="a('SmartStock-POS.apk')" download>Download for Android <app-icon name="arrow" [size]="16" /></a>
            <a class="btn btn-whatsapp" [href]="wa()" target="_blank" rel="noopener noreferrer"><app-icon name="whatsapp" [size]="16" /> Get my trial code</a>
          </div>
          <p class="note">Android only · about 51 MB · you need an activation code from us to use it.</p>
        </div>
        <div class="duo duo--sm" appReveal [revealDelay]="80" aria-hidden="true">
          <div class="dev dev--b"><img [src]="m('mini-pos-cart')" alt="" loading="lazy" /></div>
          <div class="dev dev--a"><img [src]="m('chemist-dashboard')" alt="" loading="lazy" /></div>
        </div>
      </div>
    </section>

    <section class="section" id="flyer">
      <div class="wrap split">
        <div class="flyer panel" appReveal>
          <iframe [src]="a('flyer.html?embed')" title="SmartStock flyer" loading="lazy" tabindex="-1"></iframe>
        </div>
        <div appReveal [revealDelay]="80">
          <span class="eyebrow">Printable flyer</span>
          <h2 class="section-title">Our <span class="accent">flyer</span></h2>
          <p class="text">Print it, pin it up, or pass it to another shop owner. The QR code opens WhatsApp straight to us.</p>
          <div class="actions">
            <a class="btn btn-primary" [href]="a('flyer.html')" target="_blank" rel="noopener">Open and print <app-icon name="arrow" [size]="16" /></a>
          </div>
          <p class="note">In the print window choose A4, margins none, and turn on background graphics.</p>
        </div>
      </div>
    </section>

    <section class="section" id="faq">
      <div class="wrap">
        <span class="eyebrow" appReveal>FAQ</span>
        <h2 class="section-title" appReveal [revealDelay]="60">Questions <span class="accent">shop owners ask</span></h2>
        <div class="faq" appReveal [revealDelay]="100">
          @for (f of faq; track f.q) {
            <details><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
          }
        </div>
      </div>
    </section>

    <section class="section cta">
      <div class="wrap">
        <span class="eyebrow" appReveal>Start today</span>
        <h2 class="cta__title" appReveal [revealDelay]="60">Start selling with <span>SmartStock.</span></h2>
        <p class="text" appReveal [revealDelay]="100">Message us today and get your free trial. We will set up your shop with you.</p>
        <div class="actions" appReveal [revealDelay]="140">
          <a class="btn btn-whatsapp" [href]="wa()" target="_blank" rel="noopener noreferrer"><app-icon name="whatsapp" [size]="16" /> Get a demo on WhatsApp</a>
          <a class="btn btn-ghost" [href]="company.phoneHref">Call {{ company.phone }}</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .wrap { max-width: 1280px; margin: 0 auto; padding: 0 clamp(16px, 6vw, 96px); }
    .hero { min-height: 92vh; display: flex; align-items: center; padding: 130px 0 60px; }
    .hero > .wrap { width: 100%; }
    .hero__grid, .split { display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(32px, 6vw, 80px); align-items: center; }
    .crumbs { font-family: var(--mono); font-size: .7rem; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin-bottom: 22px; }
    .crumbs a:hover { color: var(--ink); }
    .crumbs span { color: var(--ink-2); }
    .product { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
    .product img { border-radius: 10px; box-shadow: 0 0 0 1px rgba(57,181,74,.45), 0 0 18px rgba(57,181,74,.25); }
    .product .eyebrow { margin: 0; }
    .title { font-size: clamp(2.8rem, 7vw, 6.4rem); line-height: .92; letter-spacing: -.05em; max-width: 10ch; }
    .title span, .cta__title span { color: var(--acc); }
    .lead { margin-top: 22px; max-width: 44ch; color: var(--ink-2); font-size: clamp(1rem, 1.3vw, 1.15rem); }
    .text { color: var(--ink-2); font-size: 1.04rem; max-width: 54ch; }
    .note { color: var(--muted); font-size: .86rem; margin-top: 14px; }
    .actions { margin-top: 28px; display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }
    .proof { display: flex; flex-wrap: wrap; gap: 0; margin-top: 34px; border-top: 1px solid var(--line); max-width: 520px; }
    .proof div { flex: 1 1 120px; padding: 14px 16px 0 0; }
    .proof dt { font-family: var(--mono); font-size: 1.05rem; color: var(--ink); }
    .proof dd { font-family: var(--mono); font-size: .66rem; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); margin-top: 4px; }

    .dev { border-radius: 30px; border: 6px solid #142235; overflow: hidden; background: #000; line-height: 0;
      box-shadow: 0 30px 70px rgba(0,0,0,.6), 0 0 0 1px rgba(57,181,74,.3); }
    .dev img { width: 100%; height: auto; display: block; }
    .duo { position: relative; aspect-ratio: 1 / 1.15; max-width: 520px; width: 100%; margin-inline: auto; }
    .duo .dev { position: absolute; width: 52%; }
    .dev--a { left: 2%; top: 4%; transform: rotate(-6deg); z-index: 2; }
    .dev--b { left: 44%; top: 11%; transform: rotate(6deg); }
    .duo--sm { max-width: 440px; }

    .stats { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); }
    .stat { padding: 22px 18px 0 0; }
    .stat b { font-family: var(--mono); font-weight: 500; font-size: clamp(2.2rem, 4vw, 3.4rem); line-height: 1; color: var(--acc); }
    .stat h3 { font-size: 1.1rem; font-weight: 500; margin: 12px 0 6px; }
    .stat p, .cell p, .card p { color: var(--muted); font-size: .94rem; }

    .grid { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 36px;
      border-top: 1px solid var(--line); border-left: 1px solid var(--line); background: rgba(4,7,13,.5); backdrop-filter: blur(8px); }
    .cell { padding: 26px 24px 30px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
    .no { font-family: var(--mono); font-size: .7rem; color: var(--acc); }
    .cell h3, .card h3 { font-size: 1.15rem; font-weight: 500; margin: 12px 0 8px; }

    .tabs { display: flex; flex-wrap: wrap; margin: 26px 0 18px; border: 1px solid var(--line); width: fit-content; max-width: 100%; }
    .tab { padding: 10px 16px; color: var(--muted); font-family: var(--mono); font-size: .72rem; letter-spacing: .08em; text-transform: uppercase;
      border-right: 1px solid var(--line); transition: background .2s, color .2s; }
    .tab:last-child { border-right: 0; }
    .tab.on { background: rgba(57,181,74,.14); color: var(--acc); }
    .aud { display: grid; grid-template-columns: .9fr 1.6fr; gap: clamp(24px, 4vw, 48px); align-items: center; padding: clamp(22px, 3vw, 40px); }
    .aud h3 { font-size: clamp(1.6rem, 3vw, 2.4rem); letter-spacing: -.03em; margin-bottom: 10px; }
    .ticks { list-style: none; display: grid; border-top: 1px solid var(--line); margin: 20px 0 24px; }
    .ticks li { display: flex; gap: 12px; align-items: flex-start; padding: 11px 0; border-bottom: 1px solid var(--line); color: var(--ink-2); }
    .ticks app-icon { color: var(--acc); margin-top: 3px; flex-shrink: 0; }
    .shots { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
    .shots figcaption { margin-top: 10px; text-align: center; font-family: var(--mono); font-size: .64rem; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
    .dev--sm { border-radius: 20px; border-width: 4px; }
    .also { margin-top: 22px; color: var(--ink-2); font-size: .92rem; }

    .video { max-width: 320px; margin-inline: auto; border-radius: 34px; border: 7px solid #142235; overflow: hidden; background: #000;
      box-shadow: 0 30px 70px rgba(0,0,0,.6), 0 0 0 1px rgba(57,181,74,.3); }
    .video video { display: block; width: 100%; height: auto; }

    .trio { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 36px; }
    .card { padding: 24px; display: flex; flex-direction: column; }
    .status { align-self: flex-start; font-family: var(--mono); font-size: .64rem; letter-spacing: .12em; text-transform: uppercase; padding: 5px 10px; border: 1px solid; }
    .status.ok { color: var(--acc); border-color: rgba(57,181,74,.5); }
    .status.wait { color: #f5c542; border-color: rgba(245,197,66,.45); }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 20px; }
    .pair--one { grid-template-columns: 1fr; max-width: 190px; margin-inline: auto; }
    .dev--crop { border-radius: 16px; border-width: 4px; aspect-ratio: 9 / 13; }
    .dev--crop img { height: 100%; object-fit: cover; object-position: top; }
    .soon { margin-top: 14px; }
    .soon b { color: var(--acc); font-weight: 500; }
    .dev-note { margin-top: 20px; border: 1px dashed rgba(245,197,66,.45); padding: 18px; color: var(--muted); font-size: .9rem; }
    .dev-note b { display: block; font-family: var(--mono); font-weight: 500; font-size: .74rem; letter-spacing: .12em; text-transform: uppercase; color: #f5c542; margin-bottom: 6px; }
    blockquote { color: var(--ink); font-size: 1.02rem; }
    .card figcaption { margin-top: 16px; color: var(--muted); font-size: .86rem; }
    .card figcaption b { display: block; color: var(--ink); }

    .prices { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 36px; }
    .plan { padding: 24px; display: flex; flex-direction: column; }
    .plan--pop { border-color: var(--acc); background: linear-gradient(180deg, rgba(57,181,74,.12), var(--glass)); }
    .plan__tag { font-family: var(--mono); font-size: .64rem; letter-spacing: .12em; text-transform: uppercase; color: var(--acc); min-height: 1.2em; }
    .plan h3 { font-size: 1.3rem; font-weight: 500; margin: 6px 0 0; }
    .plan__amt { font-family: var(--mono); font-weight: 500; font-size: 2rem; margin-top: 12px; }
    .plan__per { color: var(--muted); font-size: .86rem; }
    .plan__save { color: var(--acc); font-size: .82rem; min-height: 1.3em; margin-top: 2px; }
    .plan ul { list-style: none; margin: 16px 0 22px; display: grid; gap: 6px; color: var(--ink-2); font-size: .92rem; flex: 1; }
    .plan li::before { content: '+ '; color: var(--acc); }
    .plan .btn { justify-content: center; }

    .install { list-style: none; border-top: 1px solid var(--line); margin-top: 20px; }
    .install li { display: flex; gap: 16px; padding: 12px 0; border-bottom: 1px solid var(--line); color: var(--ink-2); }
    .install span { font-family: var(--mono); color: var(--acc); font-size: .8rem; padding-top: 2px; }

    .flyer { width: 360px; height: 509px; margin-inline: auto; overflow: hidden; }
    .flyer iframe { width: 794px; height: 1123px; border: 0; transform: scale(.4534); transform-origin: 0 0; pointer-events: none; }

    .faq { max-width: 820px; margin-top: 30px; border-top: 1px solid var(--line); }
    details { border-bottom: 1px solid var(--line); padding: 18px 0; }
    summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 16px; font-size: 1.15rem; font-weight: 500; }
    summary::-webkit-details-marker { display: none; }
    summary::after { content: '+'; font-family: var(--mono); color: var(--acc); }
    details[open] summary::after { content: '−'; }
    details p { color: var(--ink-2); margin-top: 10px; max-width: 64ch; }

    .cta { padding-bottom: 140px; }
    .cta__title { font-size: clamp(2.4rem, 6vw, 5.4rem); line-height: .96; letter-spacing: -.045em; max-width: 14ch; margin-bottom: 16px; }

    @media (max-width: 980px) {
      .hero__grid, .split, .aud { grid-template-columns: 1fr; }
      .hero { min-height: 0; }
      .grid, .trio, .stats { grid-template-columns: 1fr; }
      .prices { grid-template-columns: 1fr 1fr; }
      .shots { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 560px) {
      .prices { grid-template-columns: 1fr; }
      .flyer { width: 300px; height: 424px; }
      .flyer iframe { transform: scale(.3778); }
    }
  `],
})
export class SmartStockComponent implements OnInit {
  private seo = inject(SeoService);

  protected readonly company = COMPANY;
  protected readonly audiences = AUDIENCES;
  protected readonly screens = SCREENS;
  protected readonly stats = STATS;
  protected readonly features = FEATURES;
  protected readonly plans = PLANS;
  protected readonly faq = FAQ;

  readonly cfg = signal<SmartStockConfig>(DEFAULTS);
  readonly audKey = signal(AUDIENCES[0].k);
  readonly aud = computed(() => AUDIENCES.find((x) => x.k === this.audKey()) ?? AUDIENCES[0]);
  readonly stories = computed(() => this.cfg().testimonials.filter((t) => t?.quote && t?.name).slice(0, 6));
  readonly wa = computed(() => {
    const c = this.cfg();
    const num = String(c.whatsapp || '').replace(/\D/g, '');
    return num ? `https://wa.me/${num}?text=${encodeURIComponent(c.message)}` : getWhatsAppUrl(c.message);
  });

  a(file: string): string { return A + file; }
  m(name: string): string { return A + 'media/' + name + '.jpg'; }

  price(key: string): string {
    if (!key) return 'KES 0';
    const v = this.cfg().prices[key];
    return v ? 'KES ' + Number(v).toLocaleString('en') : 'Ask us';
  }

  save(key: string, months?: number): string {
    const p = this.cfg().prices;
    if (!key || !months || months < 2 || !p[key] || !p['MONTHLY']) return '';
    const diff = p['MONTHLY'] * months - p[key];
    return diff > 0 ? 'Save KES ' + diff.toLocaleString('en') : '';
  }

  jump(e: Event, id: string): void {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  ngOnInit(): void {
    this.seo.update({
      title: 'SmartStock POS — run your shop from your phone | Upstack Kenya',
      description: 'Stock, sales, credit and profit in one Android app that works without internet. Built for shops in Kenya by Upstack Kenya Ltd.',
      path: '/smartstock-pos',
      image: '/smartstock/media/demo-poster.jpg',
    });
    this.loadConfig();
  }

  /** public/smartstock/config.js is the one place to change prices, trial days and quotes (the flyer reads it too). */
  private loadConfig(): void {
    if (typeof document === 'undefined') return;
    const w = window as unknown as { SS?: Partial<SmartStockConfig> };
    const apply = () => { if (w.SS) this.cfg.set({ ...DEFAULTS, ...w.SS, prices: { ...DEFAULTS.prices, ...(w.SS.prices ?? {}) } }); };
    if (w.SS) { apply(); return; }
    const s = document.createElement('script');
    s.src = A + 'config.js';
    s.onload = apply;
    document.head.appendChild(s);
  }
}
