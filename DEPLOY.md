# Deploying Upstack to Firebase Hosting

This site uses Firebase project **`upstack-website`**. Deploys must be run while the Firebase CLI is authenticated as **`devyomie@gmail.com`** (project owner). Do not use other Google accounts for deploy.

## Prerequisites

- Node.js and npm (see root `README.md`)
- [Firebase CLI](https://firebase.google.com/docs/cli): `npm install -g firebase-tools`
- Access to Firebase project **upstack-website** with the **devyomie@gmail.com** Google account

## 1. Check which account the CLI is using

```powershell
cd "c:\Users\Administrator\Desktop\upstack limited\upstack"
firebase login:list
```

You should see: `Logged in as devyomie@gmail.com`

If you see another email (for example `faheemshawn@gmail.com`), continue with step 2. **Do not deploy** until the correct account is active.

## 2. Sign in as devyomie@gmail.com

These steps require a browser on your machine (interactive login).

```powershell
firebase logout
firebase login
```

When the browser opens, choose **`devyomie@gmail.com`**. Complete sign-in, then verify:

```powershell
firebase login:list
firebase projects:list
```

Confirm **`upstack-website`** appears in the project list.

## 3. Confirm project binding

The repo already sets the default project in `.firebaserc`:

```json
{
  "projects": {
    "default": "upstack-website"
  }
}
```

Optional check:

```powershell
firebase use
```

Expected: `upstack-website (default)`

## 4. Build and deploy

From the `upstack` folder:

```powershell
npm install
npm run build
firebase deploy
```

To deploy only hosting (faster, site-only):

```powershell
npm run build
firebase deploy --only hosting
```

After a successful deploy, the CLI prints the **Hosting URL** (typically `https://upstack-website.web.app` and/or `https://upstack-website.firebaseapp.com`).

## 5. Deploy Firestore rules (admin + contact form)

When `firestore.rules` changed or first-time setup:

```powershell
firebase deploy --only firestore:rules
```

Full stack (hosting + rules):

```powershell
npm run build
firebase deploy
```

## 6. Admin panel after deploy

The admin UI is at **`/admin`** (login) and **`/admin/dashboard`** (protected). See the **Admin panel** section in `README.md` for Authentication setup and Firestore collections.

Admin access is restricted to the Firebase Auth UID set as **`adminUid`** in `src/environments/environment.prod.ts` (and `environment.ts` for local dev). Firestore rules use the same UID for read access on `contacts` and `page_views`.

Production URL example: `https://upstack-website.web.app/admin`

## Troubleshooting

| Issue | What to do |
|-------|------------|
| `HTTP Error: 403` or project not found | Wrong Google account — repeat step 2 with **devyomie@gmail.com** |
| `upstack-website` missing from `projects:list` | Ask project owner to add **devyomie@gmail.com** as Owner/Editor in [Firebase Console](https://console.firebase.google.com) |
| Build fails | Run `npm run build` locally and fix Angular errors before `firebase deploy` |
| Form or admin cannot read/write Firestore | Deploy rules: `firebase deploy --only firestore:rules`; confirm `environment.prod.ts` matches the Firebase web app config and `adminUid` matches your admin user's UID |

## Current environment note (automated check)

If `firebase login:list` shows an account other than **devyomie@gmail.com**, deployment from this machine will fail until someone completes step 2 on that machine.
