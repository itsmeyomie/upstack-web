import { Component, inject, signal } from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { IconComponent } from '../shared/icon.component';

import { RevealDirective } from '../shared/reveal.directive';

import {

  buildWhatsAppMessage,

  COMPANY,

  getWhatsAppUrl,

  SERVICES,

} from '../shared/site-data';

import { FirebaseService } from '../shared/firebase.service';



type ContactChannel = 'whatsapp' | 'form';



@Component({

  selector: 'app-contact',

  standalone: true,

  imports: [ReactiveFormsModule, RouterLink, IconComponent, RevealDirective],

  template: `

    <section class="section contact" id="contact">

      <div class="container">

        <div class="contact__card panel" appReveal>

          <div class="contact__info">

            <span class="eyebrow">Start a project</span>

            <h2 class="contact__title">Tell us what you need <span class="grad-text">built.</span></h2>

            <p class="contact__lead">

              Reach us instantly on WhatsApp or send a message through our form.

              Your success is our priority.

            </p>



            <ul class="contact__list">

              <li>

                <span class="contact__ico contact__ico--wa"><app-icon name="whatsapp" [size]="20" /></span>

                <a [href]="company.whatsappHref" target="_blank" rel="noopener noreferrer">

                  WhatsApp {{ company.whatsappDisplay }}

                </a>

              </li>

              <li>

                <span class="contact__ico"><app-icon name="phoneCall" [size]="20" /></span>

                <a [href]="company.phoneHref">{{ company.phone }}</a>

              </li>

              <li>

                <span class="contact__ico"><app-icon name="mail" [size]="20" /></span>

                <a [href]="'mailto:' + company.email">{{ company.email }}</a>

              </li>

              <li>

                <span class="contact__ico"><app-icon name="pin" [size]="20" /></span>

                <span>{{ company.location }}</span>

              </li>

            </ul>



            <a class="btn btn-whatsapp contact__wa-quick" [href]="quickWhatsAppUrl" target="_blank" rel="noopener noreferrer">

              <app-icon name="whatsapp" [size]="18" /> Chat on WhatsApp now

            </a>

          </div>



          <div class="contact__form-wrap">

            @if (sent()) {

              <div class="contact__success">

                <span class="contact__success-ico"><app-icon name="check" [size]="34" /></span>

                <h3>Thank you!</h3>

                <p>{{ successMessage() }}</p>

                <button type="button" class="btn btn-dark" (click)="reset()">Send another message</button>

              </div>

            } @else {

              <div class="contact__tabs" role="tablist" aria-label="Contact method">

                <button

                  type="button"

                  role="tab"

                  class="contact__tab"

                  [class.contact__tab--active]="channel() === 'whatsapp'"

                  [attr.aria-selected]="channel() === 'whatsapp'"

                  (click)="setChannel('whatsapp')"

                >

                  <app-icon name="whatsapp" [size]="18" /> WhatsApp

                </button>

                <button

                  type="button"

                  role="tab"

                  class="contact__tab"

                  [class.contact__tab--active]="channel() === 'form'"

                  [attr.aria-selected]="channel() === 'form'"

                  (click)="setChannel('form')"

                >

                  <app-icon name="mail" [size]="18" /> Email Form

                </button>

              </div>



              <form class="form" [formGroup]="form" (ngSubmit)="submit()" novalidate>

                <div class="form__honeypot" aria-hidden="true">

                  <label for="website">Website</label>

                  <input id="website" type="text" formControlName="website" tabindex="-1" autocomplete="off" />

                </div>



                <div class="form__row">

                  <div class="field">

                    <label for="contact-name">Full Name</label>

                    <input id="contact-name" type="text" formControlName="name" placeholder="John Doe" autocomplete="name" />

                    @if (invalid('name')) { <small>Please enter your name.</small> }

                  </div>

                  <div class="field">

                    <label for="contact-email">Email</label>

                    <input id="contact-email" type="email" formControlName="email" placeholder="you@company.com" autocomplete="email" />

                    @if (channel() === 'form' && invalid('email')) { <small>Enter a valid email.</small> }

                  </div>

                </div>



                <div class="form__row">

                  <div class="field">

                    <label for="contact-phone">Phone</label>

                    <input id="contact-phone" type="tel" formControlName="phone" placeholder="07xx xxx xxx" autocomplete="tel" />

                  </div>

                  <div class="field">

                    <label for="contact-service">Service of Interest</label>

                    <select id="contact-service" formControlName="service">

                      <option value="">Select a service</option>

                      @for (s of services; track s.slug) {

                        <option [value]="s.title">{{ s.title }}</option>

                      }

                      <option value="General Enquiry">General Enquiry</option>

                    </select>

                  </div>

                </div>



                <div class="field">

                  <label for="contact-message">Message</label>

                  <textarea id="contact-message" rows="4" formControlName="message" placeholder="Tell us about your project or needs..."></textarea>

                  @if (invalid('message')) { <small>Please add a short message.</small> }

                </div>



                <p class="form__privacy">

                  By contacting us you agree to our

                  <a routerLink="/privacy">Privacy Policy</a>.

                </p>



                @if (error()) {

                  <div class="form__error" role="alert">

                    <p>We couldn't save your form right now.</p>

                    <p>

                      Please use

                      <a [href]="whatsappFallbackUrl()" target="_blank" rel="noopener noreferrer">WhatsApp</a>,

                      email <a [href]="'mailto:' + company.email">{{ company.email }}</a>,

                      or call <a [href]="company.phoneHref">{{ company.phone }}</a>.

                    </p>

                  </div>

                }



                @if (channel() === 'whatsapp') {

                  <button type="button" class="btn btn-whatsapp form__submit" (click)="openWhatsApp()">

                    Continue on WhatsApp <app-icon name="whatsapp" [size]="18" />

                  </button>

                  <p class="form__hint">Opens WhatsApp with your message pre-filled — instant reply from our team.</p>

                } @else {

                  <button type="submit" class="btn btn-primary form__submit" [disabled]="loading()">

                    {{ loading() ? 'Sending...' : 'Send Message' }}

                    @if (!loading()) { <app-icon name="arrow" [size]="18" /> }

                  </button>

                  @if (!firebaseReady()) {

                    <p class="form__hint">

                      Form storage activates when Firebase is connected. Until then, use WhatsApp for the fastest response.

                    </p>

                  }

                }

              </form>

            }

          </div>

        </div>

      </div>

    </section>

  `,

  styles: [`
    .contact__card { display: grid; grid-template-columns: .9fr 1.1fr; }
    .contact__info { padding: clamp(28px, 4vw, 52px); border-right: 1px solid var(--line); }
    .contact__title { font-size: clamp(2.2rem, 4.6vw, 3.8rem); line-height: .98; letter-spacing: -.04em; margin-bottom: 18px; }
    .contact__lead { color: var(--ink-2); margin-bottom: 30px; }
    .contact__list { display: grid; border-top: 1px solid var(--line); margin-bottom: 28px; }
    .contact__list li { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid var(--line); font-size: 1.02rem; }
    .contact__list a:hover { color: var(--acc); }
    .contact__ico { display: inline-flex; color: var(--acc); }
    .contact__ico--wa { color: #25d366; }

    .contact__form-wrap { padding: clamp(28px, 4vw, 52px); }
    .contact__tabs { display: grid; grid-template-columns: 1fr 1fr; border: 1px solid var(--line); margin-bottom: 26px; }
    .contact__tab { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 13px; color: var(--muted);
      font-family: var(--mono); font-size: .74rem; letter-spacing: .08em; text-transform: uppercase; transition: background .2s, color .2s; }
    .contact__tab + .contact__tab { border-left: 1px solid var(--line); }
    .contact__tab--active { background: rgba(57, 181, 74, .12); color: var(--acc); }

    .form { display: grid; gap: 18px; }
    .form__honeypot { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
    .form__row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
    .field { display: grid; gap: 7px; }
    .field label { font-family: var(--mono); font-size: .68rem; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
    .field input, .field select, .field textarea { width: 100%; font: inherit; font-size: 1rem; color: var(--ink);
      background: rgba(232, 238, 246, .04); border: 1px solid var(--line-2); border-radius: 0; padding: 13px 14px;
      transition: border-color .2s, background .2s; }
    .field select option { background: #0a1220; color: var(--ink); }
    .field input::placeholder, .field textarea::placeholder { color: #5c6b80; }
    .field input:focus, .field select:focus, .field textarea:focus { outline: none; border-color: var(--acc); background: rgba(57,181,74,.05); }
    .field textarea { resize: vertical; min-height: 120px; }
    .field small { color: #ff7a7a; font-size: .8rem; }

    .form__privacy, .form__hint { font-size: .84rem; color: var(--muted); }
    .form__privacy a, .form__error a { color: var(--acc); text-decoration: underline; text-underline-offset: 3px; }
    .form__error { border: 1px solid rgba(255,122,122,.5); background: rgba(255,90,90,.08); padding: 14px 16px; font-size: .9rem; color: var(--ink-2); }
    .form__submit { justify-self: start; }
    .form__submit:disabled { opacity: .6; cursor: not-allowed; }

    .contact__success { display: grid; justify-items: start; gap: 14px; padding: 20px 0; }
    .contact__success-ico { display: inline-flex; width: 60px; height: 60px; align-items: center; justify-content: center;
      border: 1px solid var(--acc); color: var(--acc); }
    .contact__success h3 { font-size: 1.8rem; }
    .contact__success p { color: var(--ink-2); }

    @media (max-width: 960px) {
      .contact__card { grid-template-columns: 1fr; }
      .contact__info { border-right: 0; border-bottom: 1px solid var(--line); }
    }
    @media (max-width: 560px) {
      .form__row { grid-template-columns: 1fr; }
      .contact__wa-quick, .form__submit { width: 100%; }
    }
  `],

})

export class ContactComponent {

  private fb = inject(FormBuilder);

  private firebase = inject(FirebaseService);



  protected readonly company = COMPANY;

  protected readonly services = SERVICES;

  protected readonly quickWhatsAppUrl = getWhatsAppUrl(

    'Hello Upstack, I would like to enquire about your services.',

  );



  channel = signal<ContactChannel>('whatsapp');

  loading = signal(false);

  sent = signal(false);

  error = signal(false);

  successMessage = signal('Your message has been received. Our team will reach out shortly.');



  form = this.fb.nonNullable.group({

    name: ['', [Validators.required, Validators.minLength(2)]],

    email: ['', [Validators.email]],

    phone: [''],

    service: [''],

    message: ['', [Validators.required, Validators.minLength(5)]],

    website: [''],

  });



  firebaseReady = () => this.firebase.isConfigured;



  setChannel(channel: ContactChannel): void {

    this.channel.set(channel);

    this.error.set(false);

    const email = this.form.get('email');

    if (channel === 'form') {

      email?.setValidators([Validators.required, Validators.email]);

    } else {

      email?.setValidators([Validators.email]);

    }

    email?.updateValueAndValidity();

  }



  invalid(ctrl: string): boolean {

    const c = this.form.get(ctrl);

    return !!c && c.invalid && (c.dirty || c.touched);

  }



  whatsappFallbackUrl(): string {

    return this.buildUrlFromForm();

  }



  openWhatsApp(): void {

    this.error.set(false);

    if (!this.validateForWhatsApp()) return;

    window.open(this.buildUrlFromForm(), '_blank', 'noopener,noreferrer');

  }



  async submit(): Promise<void> {

    this.error.set(false);

    this.setChannel('form');

    const email = this.form.get('email');

    email?.setValidators([Validators.required, Validators.email]);

    email?.updateValueAndValidity();



    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;

    }



    const raw = this.form.getRawValue();

    if (raw.website) {

      this.sent.set(true);

      return;

    }



    if (!this.firebase.isConfigured) {

      this.openWhatsApp();

      return;

    }



    this.loading.set(true);

    try {

      const { name, email: em, phone, service, message } = raw;

      await this.firebase.submitContact({ name, email: em, phone, service, message });

      this.successMessage.set('Your message has been saved. Our team will reach out shortly.');

      this.sent.set(true);

    } catch {

      this.error.set(true);

    } finally {

      this.loading.set(false);

    }

  }



  reset(): void {

    this.form.reset();

    this.sent.set(false);

    this.error.set(false);

    this.channel.set('whatsapp');

    this.setChannel('whatsapp');

  }



  private validateForWhatsApp(): boolean {

    const name = this.form.get('name');

    const message = this.form.get('message');

    name?.markAsTouched();

    message?.markAsTouched();

    return !!name?.valid && !!message?.valid;

  }



  private buildUrlFromForm(): string {

    const { name, email, phone, service, message } = this.form.getRawValue();

    return getWhatsAppUrl(buildWhatsAppMessage({ name, email, phone, service, message }));

  }

}

