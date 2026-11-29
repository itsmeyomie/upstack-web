import { Component, Input, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

const ICONS: Record<string, string> = {
  ai: '<path d="M12 2a3 3 0 0 1 3 3 3 3 0 0 1 2 5.2A3 3 0 0 1 15 16v.5A2.5 2.5 0 0 1 12.5 19h-1A2.5 2.5 0 0 1 9 16.5V16a3 3 0 0 1-2-5.8A3 3 0 0 1 9 5a3 3 0 0 1 3-3Z"/><path d="M12 7v9M9 10h6M8.5 13h7"/>',
  cloud: '<path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.34 9.5 4 4 0 0 0 7 17.5"/><path d="M12 21v-8m0 0-2.5 2.5M12 13l2.5 2.5"/>',
  server: '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
  cctv: '<path d="M3 7l13-3 1.5 4.5L4.5 11.5 3 7Z"/><path d="M14.5 8.5 20 7M7 11.5V15a2 2 0 0 0 2 2h2"/><circle cx="11" cy="20" r="1"/>',
  biometric: '<path d="M12 11v3M7 12a5 5 0 0 1 10 0v1M5 13a7 7 0 0 1 14 0v2M9 15c0 2 .5 3 .5 4M15 15c0 2.5-.5 3.5-1 5"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  equipment: '<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M2 3h2l2.4 12.5a2 2 0 0 0 2 1.5h7.7a2 2 0 0 0 2-1.6L21 7H5.2"/>',
  gaming: '<rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 11v3M5.5 12.5h3M15.5 12h.01M18 14h.01"/>',
  web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6.2 6.5h.01M8.7 6.5h.01M11.2 6.5h.01"/>',
  code: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4M13 6l-2 12"/>',
  mobile: '<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M9 6h6M9.5 10h1M13.5 10h1M9.5 13.5h1M13.5 13.5h1M10 18h4"/>',
  webapp: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8.5h18M6.5 12h4M6.5 15h6M14.5 11.5h3v4.5h-3z"/>',
  erp: '<path d="M3 4h7v6H3zM14 4h7v4h-7zM14 11h7v9h-7zM3 13h7v7H3z"/>',
  agritech: '<path d="M12 21v-9M12 12c0-3 2.5-5 6-5 0 3.5-2.5 5-6 5ZM12 14c0-2.5-2-4.5-5-4.5 0 3 2 4.5 5 4.5Z"/>',
  chart: '<path d="M4 19V5M4 19h16M8 16v-4M12 16V9M16 16v-7"/><circle cx="16" cy="7" r="1.5" fill="currentColor" stroke="none"/>',
  migration: '<path d="M4 7h8l-2-2M12 7l2-2M4 17h8l-2 2M12 17l2 2"/><rect x="14" y="5" width="6" height="14" rx="1.5"/><path d="M16 9h2M16 12h2M16 15h2"/>',
  report: '<path d="M7 3h7l3 3v15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>',
  training: '<path d="M4 19V5M4 19h16"/><path d="M8 17V9l4-2 4 2v8"/><path d="M12 7V5M12 7l2-1M12 7l-2-1"/><circle cx="12" cy="13" r="1.5"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 6a3 3 0 0 1 0 6M17 14a6 6 0 0 1 4 6"/>',
  processes: '<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M8 13l2.5-3 2 2L16 8M10 21h4M12 17v4"/>',
  performance: '<path d="M4 19V5M4 19h16M8 16v-4M12 16V8M16 16v-7"/>',
  badge: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5 8 21l4-2 4 2-1-7.5"/>',
  support: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/><path d="M20 19a4 4 0 0 1-4 3h-2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z"/><path d="m9 12 2 2 4-4"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 2a6 6 0 0 1 4 10.5c-.7.7-1 1.3-1 2.5H9c0-1.2-.3-1.8-1-2.5A6 6 0 0 1 12 2Z"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"/>',
  phoneCall: '<path d="M5 4h4l1.5 5-2 1a11 11 0 0 0 5 5l1-2 5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin: '<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 7"/>',
  star: '<path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.8 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  secure: '<path d="M12 3l7 3v5c0 4.5-3 7.5-7 8.5C8 18.5 5 15.5 5 11V6l7-3Z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  growth: '<path d="M4 19h16M7 16v-3M12 16V9M17 16V6"/><path d="m13 7 4-1 1 4"/>',
  whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l4.9-1.3A10 10 0 1 0 12 2Z"/><path d="M8.5 9.5c.2-.5.4-.5.7-.5h.6c.2 0 .4 0 .6.4l.8 1.9c.1.2.1.4 0 .6l-.9 1c0 .2 0 .3.2.5 1 1.2 2.3 2 3.8 2.3.2 0 .4 0 .5-.1l1.4-.8c.2-.1.4-.1.6 0l1.9 1c.2.1.3.3.2.5-.3.9-.9 1.7-1.7 2.2a4.2 4.2 0 0 1-2.2.6 8.6 8.6 0 0 1-4.1-1.1 8.4 8.4 0 0 1-3-3.1 8.6 8.6 0 0 1-1-4.2c0-.8.2-1.6.6-2.2.5-.8 1.3-1.4 2.2-1.7"/>',
};

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      [attr.stroke-width]="stroke"
      stroke-linecap="round"
      stroke-linejoin="round"
      [innerHTML]="svg"
      aria-hidden="true"
    ></svg>
  `,
  styles: [':host{display:inline-flex;line-height:0}'],
})
export class IconComponent {
  @Input() name = '';
  @Input() size = 24;
  @Input() stroke = 1.7;

  private sanitizer = inject(DomSanitizer);

  get svg(): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(ICONS[this.name] ?? '');
  }
}
