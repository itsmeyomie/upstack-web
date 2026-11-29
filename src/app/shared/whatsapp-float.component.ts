import { Component } from '@angular/core';
import { IconComponent } from './icon.component';
import { COMPANY, getWhatsAppUrl } from './site-data';

@Component({
  selector: 'app-whatsapp-float',
  standalone: true,
  imports: [IconComponent],
  template: `
    <a
      class="wa-float"
      [href]="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Upstack on WhatsApp"
    >
      <app-icon name="whatsapp" [size]="28" />
    </a>
  `,
  styles: [`
    .wa-float { position: fixed; right: 22px; bottom: 22px; z-index: 90; width: 56px; height: 56px;
      display: inline-flex; align-items: center; justify-content: center; color: #25d366;
      background: rgba(4, 7, 13, .75); border: 1px solid #25d366; backdrop-filter: blur(8px);
      transition: background .25s, color .25s; }
    .wa-float::after { content: ''; position: absolute; inset: -6px; border: 1px solid rgba(37, 211, 102, .35);
      animation: ping 2.6s ease-out infinite; }
    .wa-float:hover { background: #25d366; color: #04070d; }
    @keyframes ping { 0% { opacity: 1; transform: scale(.9); } 100% { opacity: 0; transform: scale(1.35); } }
    @media (max-width: 480px) { .wa-float { right: 16px; bottom: 16px; width: 52px; height: 52px; } }
    @media (prefers-reduced-motion: reduce) { .wa-float::after { animation: none; opacity: 0; } }
  `],
})
export class WhatsappFloatComponent {
  protected readonly whatsappUrl = getWhatsAppUrl(
    'Hello Upstack, I would like to enquire about your services.',
  );
  protected readonly company = COMPANY;
}
