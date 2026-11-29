import { Injectable, signal } from '@angular/core';

/** The four layers of the Upstack stack. Every service belongs to exactly one. */
export interface StackLayer {
  index: number;
  name: string;
  blurb: string;
  slugs: string[];
}

export const LAYERS: StackLayer[] = [
  {
    index: 0,
    name: 'Infrastructure',
    blurb: 'Servers, cloud, networks, phones and the equipment to run them.',
    slugs: ['server-install-config-maintenance', 'cloud-solutions', 'ip-phones-install-config-maintenance', 'it-equipment-sourcing'],
  },
  {
    index: 1,
    name: 'Security',
    blurb: 'Cameras, access control and support that is on call around the clock.',
    slugs: ['cctv-install-config-maintenance', 'biometric-solutions', 'gaming-it-support-24-7'],
  },
  {
    index: 2,
    name: 'Software',
    blurb: 'Websites, apps and business systems built for how you actually work.',
    slugs: ['website-design-development', 'custom-software-systems-development', 'android-mobile-app-development', 'web-app-development', 'erp-solutions-implementation', 'erp-migration'],
  },
  {
    index: 3,
    name: 'Intelligence',
    blurb: 'Data, reporting, AI and automation, plus training for your team.',
    slugs: ['ai-solutions', 'data-analysis', 'data-reporting', 'agritech-solutions', 'training'],
  },
];

export function getLayerForSlug(slug: string): StackLayer | undefined {
  return LAYERS.find((l) => l.slugs.includes(slug));
}

/**
 * home    – full stack, explodes as you scroll the homepage
 * service – the service's layer is pulled out of the stack and lit
 * page    – calm, assembled stack (privacy, terms)
 * lost    – the stack falls apart (404)
 */
export type SceneMode = 'home' | 'service' | 'page' | 'lost';

@Injectable({ providedIn: 'root' })
export class SceneService {
  readonly mode = signal<SceneMode>('home');
  /** Layer to highlight, or -1 for none. */
  readonly layer = signal<number>(-1);
  /** True once the visitor has scrolled into the homepage launch section: the rocket lifts off. */
  readonly launch = signal(false);

  set(mode: SceneMode, layer = -1): void {
    this.mode.set(mode);
    this.layer.set(layer);
    this.launch.set(false);
  }
}
