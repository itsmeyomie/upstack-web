import { describe, expect, it } from 'vitest';
import { LAYERS, getLayerForSlug } from './scene.service';
import { SERVICES } from './site-data';

describe('stack layers', () => {
  it('puts every service in exactly one layer', () => {
    for (const s of SERVICES) {
      const owners = LAYERS.filter((l) => l.slugs.includes(s.slug));
      expect(owners.length, s.slug).toBe(1);
    }
  });

  it('only lists slugs that exist', () => {
    const known = new Set(SERVICES.map((s) => s.slug));
    for (const l of LAYERS) {
      for (const slug of l.slugs) expect(known.has(slug), slug).toBe(true);
    }
  });

  it('finds the layer for a slug', () => {
    expect(getLayerForSlug('cctv-install-config-maintenance')?.name).toBe('Security');
    expect(getLayerForSlug('nope')).toBeUndefined();
  });
});
