# Upstack Kenya Limited — Website

Production-ready marketing website for **Upstack Kenya Limited**, built with **Angular 21** and **Firebase Hosting**.

## Tech stack

- **Angular 21** — standalone components, signals, lazy routes
- **SCSS** — brand design system (navy / blue / green)
- **WhatsApp** — primary contact channel (works immediately)
- **Firebase** — optional Firestore form storage + Hosting deploy
- **Vitest** — unit tests

## Features

- Homepage with hero, services grid, about, why us, clients, contact
- **14 dedicated service pages** at `/services/:slug`
- **WhatsApp contact** — floating button, hero CTA, contact tabs, service page quotes
- Privacy Policy (`/privacy`) and Terms of Service (`/terms`)
- SEO: dynamic meta tags, sitemap, robots.txt, Open Graph, Twitter cards
- Email form with honeypot (stores to Firestore when Firebase is connected)
- Security headers via Firebase Hosting

## Getting started

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build → dist/upstack/browser
npm test           # unit tests
```

## Launch checklist (in order)

### 1. Add your images
Photos live in `public/images/photos/` — see `public/images/README.md`.
Also add `public/favicon.ico`.

```bash
npm run build
# Verify dist/upstack/browser/images/ contains your files
```

### 2. Deploy the site
WhatsApp contact works out of the box - no backend required.

**Firebase account:** sign in with **`devyomie@gmail.com`** (`firebase login`). Default project **`upstack-website`** is in `.firebaserc`. See **[DEPLOY.md](./DEPLOY.md)** for logout/login steps, verification, and troubleshooting.

```bash
npm install -g firebase-tools   # one time
firebase login:list             # must show devyomie@gmail.com
firebase login                  # if needed - choose devyomie@gmail.com in the browser
npm run build
firebase deploy                 # hosting (+ firestore rules if configured)
```

Hosting-only: `firebase deploy --only hosting`

### 3. Configure Firebase (optional — last step)
Only needed if you want the **email form** to save leads to Firestore.

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Add a **Web app** and copy the SDK config
3. Paste values into **`src/environments/environment.prod.ts`**
4. Create a **Cloud Firestore** database (production mode)
5. Deploy rules: `firebase deploy --only firestore:rules`
6. Rebuild and redeploy: `npm run build && firebase deploy`

Production builds use `environment.prod.ts` automatically via `angular.json`.

> Until Firebase is connected, the email form tab opens WhatsApp with your message pre-filled. WhatsApp is always the fastest way to reach the team.

## Contact channels

| Channel | Status |
|---------|--------|
| **WhatsApp** | Ready now — `0700 133 757` |
| **Phone / Email** | Ready now |
| **Email form → Firestore** | After Firebase setup (optional) |

Update WhatsApp number in `src/app/shared/site-data.ts` (`whatsapp`, `whatsappHref`) if needed.

## Project structure

```
src/app/
  components/       hero, services, about, why-us, clients, contact, footer, navbar
  pages/            home, service-detail, privacy, terms, not-found, admin-login, admin-dashboard
  shared/           site-data, seo.service, firebase.service, auth.service, analytics.service, whatsapp-float
  guards/           admin-auth.guard
public/
  images/           brand imagery (you provide)
  robots.txt
  sitemap.xml
firebase.json       hosting + security headers
firestore.rules     optional — validated contact form writes
```

## Editing content

- **Copy, phone, WhatsApp:** `src/app/shared/site-data.ts`
- **Service page detail content:** `src/app/shared/service-content.ts`
- **Site URL for SEO:** `siteUrl` in environment files

## Admin panel

Private dashboard at **`/admin`** (not linked from the public navbar — access via direct URL only).

| Route | Purpose |
|-------|---------|
| `/admin` | Email/password login |
| `/admin/dashboard` | Protected analytics & contact dashboard |

### Firestore collections

| Collection | Public write | Admin read | Fields |
|------------|--------------|------------|--------|
| `contacts` | Create (contact form) | Yes (admin UID only) | name, email, phone, service, message, createdAt, source |
| `page_views` | Create (route tracking) | Yes (admin UID only) | path, serviceSlug, serviceTitle, referrer, userAgent, sessionId, city, country, region, timestamp |

### Create the first admin user

1. Open [Firebase Console](https://console.firebase.google.com) → your project
2. Go to **Authentication** → **Sign-in method** → enable **Email/Password**
3. Go to **Authentication** → **Users** → **Add user**
4. Enter admin email and a strong password
5. Sign in at `https://your-domain/admin` (or `http://localhost:4200/admin` locally)

Only the Firebase Auth user whose UID matches **`adminUid`** in `environment.ts` / `environment.prod.ts` can access the dashboard or read Firestore admin data. The UID is currently configured in those environment files.

### Deploy Firestore rules

After updating `firestore.rules` (contacts + page_views security):

```bash
firebase deploy --only firestore:rules
```

Rules summary:
- **`contacts`**: anyone can create (validated); only the configured admin UID can read
- **`page_views`**: anyone can create (validated); only the configured admin UID can read
- Everything else: denied by default

### Admin features

- Overview stats: total contacts, page views, unique sessions, top viewed service
- Contact requests table with service filter
- Website activity table (paths, locations, sessions)
- Service interest summary (CSS bar chart — views vs contacts per service)
