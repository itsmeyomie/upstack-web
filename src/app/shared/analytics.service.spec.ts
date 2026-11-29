import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { describe, expect, it, vi } from 'vitest';
import { AnalyticsService } from './analytics.service';
import { FirebaseService } from './firebase.service';

describe('AnalyticsService', () => {
  it('initializes without throwing', () => {
    localStorage.clear();
    sessionStorage.clear();

    TestBed.configureTestingModule({
      providers: [
        AnalyticsService,
        {
          provide: FirebaseService,
          useValue: {
            isConfigured: false,
            trackPageView: vi.fn(),
          },
        },
        {
          provide: Router,
          useValue: {
            events: { pipe: () => ({ subscribe: () => undefined }) },
            url: '/',
          },
        },
      ],
    });

    const service = TestBed.inject(AnalyticsService);
    expect(() => service.init()).not.toThrow();
  });
});
