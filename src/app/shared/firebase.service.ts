import { Injectable } from '@angular/core';
import { initializeApp, FirebaseApp, getApps } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  Firestore,
  Timestamp,
} from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { environment } from '../../environments/environment';

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface ContactRecord extends ContactPayload {
  id: string;
  createdAt: Date | null;
  source?: string;
}

export interface PageViewPayload {
  path: string;
  serviceSlug: string | null;
  serviceTitle: string | null;
  referrer: string;
  userAgent: string;
  sessionId: string;
  city: string | null;
  country: string | null;
  region: string | null;
}

export interface PageViewRecord extends PageViewPayload {
  id: string;
  timestamp: Date | null;
}

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  private app: FirebaseApp | null = null;
  private db: Firestore | null = null;
  private auth: Auth | null = null;

  /** Returns true once Firebase has a non-placeholder config. */
  get isConfigured(): boolean {
    return !environment.firebase.apiKey.startsWith('YOUR_');
  }

  private ensureApp(): FirebaseApp | null {
    if (!this.isConfigured) return null;
    if (!this.app) {
      this.app = getApps().length ? getApps()[0]! : initializeApp(environment.firebase);
    }
    return this.app;
  }

  private ensureDb(): Firestore | null {
    const app = this.ensureApp();
    if (!app) return null;
    if (!this.db) {
      this.db = getFirestore(app);
    }
    return this.db;
  }

  ensureAuth(): Auth | null {
    const app = this.ensureApp();
    if (!app) return null;
    if (!this.auth) {
      this.auth = getAuth(app);
    }
    return this.auth;
  }

  async submitContact(payload: ContactPayload): Promise<void> {
    const db = this.ensureDb();
    if (!db) {
      if (environment.production) {
        throw new Error('NOT_CONFIGURED');
      }
      console.warn('[Upstack] Firebase not configured (dev). Contact payload:', payload);
      throw new Error('NOT_CONFIGURED');
    }

    await addDoc(collection(db, 'contacts'), {
      ...payload,
      createdAt: serverTimestamp(),
      source: 'website',
    });
  }

  async trackPageView(payload: PageViewPayload): Promise<void> {
    const db = this.ensureDb();
    if (!db) return;

    try {
      await addDoc(collection(db, 'page_views'), {
        ...payload,
        timestamp: serverTimestamp(),
      });
    } catch (err) {
      console.warn('[Upstack] Page view tracking failed:', err);
    }
  }

  async getContacts(): Promise<ContactRecord[]> {
    const db = this.ensureDb();
    if (!db) return [];

    const snap = await getDocs(query(collection(db, 'contacts'), orderBy('createdAt', 'desc')));
    return snap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data['name'] ?? '',
        email: data['email'] ?? '',
        phone: data['phone'] ?? '',
        service: data['service'] ?? '',
        message: data['message'] ?? '',
        source: data['source'],
        createdAt: toDate(data['createdAt']),
      };
    });
  }

  async getPageViews(): Promise<PageViewRecord[]> {
    const db = this.ensureDb();
    if (!db) return [];

    const snap = await getDocs(query(collection(db, 'page_views'), orderBy('timestamp', 'desc')));
    return snap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        path: data['path'] ?? '',
        serviceSlug: data['serviceSlug'] ?? null,
        serviceTitle: data['serviceTitle'] ?? null,
        referrer: data['referrer'] ?? '',
        userAgent: data['userAgent'] ?? '',
        sessionId: data['sessionId'] ?? '',
        city: data['city'] ?? null,
        country: data['country'] ?? null,
        region: data['region'] ?? null,
        timestamp: toDate(data['timestamp']),
      };
    });
  }
}

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  if (value instanceof Date) {
    return value;
  }
  return null;
}
