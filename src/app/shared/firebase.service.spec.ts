import { describe, expect, it, vi } from 'vitest';
import { addDoc, getDocs } from 'firebase/firestore';

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn(() => ({})),
  getApps: vi.fn(() => []),
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(() => ({})),
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(() => ({})),
  collection: vi.fn(() => ({})),
  addDoc: vi.fn(() => Promise.resolve({ id: 'test-id' })),
  getDocs: vi.fn(() => Promise.resolve({ docs: [] })),
  query: vi.fn((ref) => ref),
  orderBy: vi.fn(() => ({})),
  serverTimestamp: vi.fn(() => ({ seconds: 0 })),
}));

import { FirebaseService } from './firebase.service';
import { environment } from '../../environments/environment';

describe('FirebaseService', () => {
  it('reports configured when credentials are not placeholders', () => {
    const service = new FirebaseService();
    expect(service.isConfigured).toBe(!environment.firebase.apiKey.startsWith('YOUR_'));
  });

  it('throws NOT_CONFIGURED when credentials are placeholders', async () => {
    const service = new FirebaseService();
    if (service.isConfigured) {
      return;
    }

    await expect(
      service.submitContact({
        name: 'Test User',
        email: 'test@example.com',
        phone: '',
        service: '',
        message: 'Hello from tests',
      }),
    ).rejects.toThrow('NOT_CONFIGURED');
  });

  it('submits contact when Firebase is configured', async () => {
    const service = new FirebaseService();
    if (!service.isConfigured) {
      return;
    }

    await expect(
      service.submitContact({
        name: 'Test User',
        email: 'test@example.com',
        phone: '',
        service: '',
        message: 'Hello from tests',
      }),
    ).resolves.toBeUndefined();

    expect(addDoc).toHaveBeenCalled();
  });

  it('tracks page views without throwing when configured', async () => {
    const service = new FirebaseService();
    if (!service.isConfigured) {
      return;
    }

    await expect(
      service.trackPageView({
        path: '/services/ai-solutions',
        serviceSlug: 'ai-solutions',
        serviceTitle: 'AI Solutions',
        referrer: '',
        userAgent: 'vitest',
        sessionId: 'test-session-id',
        city: null,
        country: null,
        region: null,
      }),
    ).resolves.toBeUndefined();

    expect(addDoc).toHaveBeenCalled();
  });

  it('returns empty arrays when Firebase is not configured', async () => {
    const service = new FirebaseService();
    if (service.isConfigured) {
      return;
    }

    await expect(service.getContacts()).resolves.toEqual([]);
    await expect(service.getPageViews()).resolves.toEqual([]);
    expect(getDocs).not.toHaveBeenCalled();
  });
});
