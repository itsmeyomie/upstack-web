import { describe, expect, it } from 'vitest';
import {
  buildWhatsAppMessage,
  getRelatedServices,
  getServiceBySlug,
  getServiceWhatsAppUrl,
  getWhatsAppUrl,
  SERVICES,
} from './site-data';

describe('site-data', () => {
  it('defines 18 services with unique slugs', () => {
    expect(SERVICES.length).toBe(18);
    const slugs = SERVICES.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(18);
  });

  it('getServiceBySlug resolves known services', () => {
    expect(getServiceBySlug('ai-solutions')?.title).toBe('AI Solutions');
    expect(getServiceBySlug('android-mobile-app-development')?.title).toBe(
      'Android & Mobile App Development',
    );
  });

  it('getServiceBySlug returns undefined for unknown slugs', () => {
    expect(getServiceBySlug('does-not-exist')).toBeUndefined();
  });

  it('getRelatedServices excludes the current service', () => {
    const current = getServiceBySlug('ai-solutions')!;
    const related = getRelatedServices(current, 3);
    expect(related.length).toBe(3);
    expect(related.every((s) => s.slug !== current.slug)).toBe(true);
  });

  it('each service has page content fields', () => {
    for (const service of SERVICES) {
      expect(service.overview.length).toBeGreaterThan(20);
      expect(service.process.length).toBeGreaterThanOrEqual(4);
      expect(service.deliverables.length).toBeGreaterThan(0);
      expect(service.outcomes.length).toBeGreaterThan(0);
    }
  });

  it('buildWhatsAppMessage formats enquiry text', () => {
    const message = buildWhatsAppMessage({
      name: 'Jane Doe',
      service: 'AI Solutions',
      message: 'Need automation help',
      email: 'jane@example.com',
    });
    expect(message).toContain('Jane Doe');
    expect(message).toContain('AI Solutions');
    expect(message).toContain('jane@example.com');
  });

  it('getWhatsAppUrl encodes message for wa.me', () => {
    expect(getWhatsAppUrl('Hello')).toContain('wa.me/254700133757');
    expect(getWhatsAppUrl('Hello')).toContain('text=Hello');
  });

  it('getServiceWhatsAppUrl includes service title', () => {
    expect(getServiceWhatsAppUrl('Cloud Solutions')).toContain('Cloud%20Solutions');
  });
});
