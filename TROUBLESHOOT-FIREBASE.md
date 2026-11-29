# Firebase deploy troubleshooting (Upstack)

## Current diagnosis (2026-06-28, re-checked)

| Check | Result |
|-------|--------|
| `firebase login:list` | **faheemshawn@gmail.com** (still wrong — use devyomie@gmail.com) |
| `FIREBASE_TOKEN` | Not set |
| `.firebaserc` default | **upstack-website** |
| `environment*.ts` `adminUid` | **n8Bc8t7Ae1dmCE1dkYf8t7gEp2D3** |
| `firestore.rules` admin UID | **n8Bc8t7Ae1dmCE1dkYf8t7gEp2D3** (matches env) |
| Firestore rules deploy | **Not run** — blocked until CLI uses devyomie@gmail.com or `FIREBASE_TOKEN` |

**Admin user setup (Console):** see [ADMIN-SETUP.md](./ADMIN-SETUP.md).

### Root cause

Deploy fails because the Firebase CLI is authenticated as **faheemshawn@gmail.com**, which does **not** have access to project **upstack-website**. That project is configured in the repo and in the web app config (project number `423636795114`); it is expected to live under **devyomie@gmail.com**.

This is an **account / IAM mismatch**, not a bad `.firebaserc` or environment `projectId`.

---

## Fix (interactive — run on your machine)

The agent cannot run `firebase login` interactively here. Do these steps locally in PowerShell:

### 1. Sign out the wrong account

```powershell
cd "c:\Users\Administrator\Desktop\upstack limited\upstack"
firebase logout
```

### 2. Sign in as the Upstack owner

```powershell
firebase login
```

Use **devyomie@gmail.com** when the browser opens.

Optional: add another Google account without removing the first:

```powershell
firebase login:add
```

Then switch default:

```powershell
firebase login:use devyomie@gmail.com
```

### 3. Verify project access

```powershell
firebase login:list
firebase projects:list
```

You should see **upstack-website** in the list.

If it is **missing**:

1. Open [Firebase Console](https://console.firebase.google.com/) while signed in as **devyomie@gmail.com**.
2. Confirm project **upstack-website** exists (matches app config: messaging sender `423636795114`).
3. If it was never created, create a project with ID **upstack-website** (or pick a new ID and update config — see below).

### 4. Select project and deploy

```powershell
firebase use upstack-website
firebase deploy --only firestore:rules
firebase deploy
```

Ensure the app is built before full deploy (hosting serves `dist/upstack/browser`):

```powershell
npm run build
firebase deploy
```

### 5. Hosting URLs (after successful deploy)

Typical URLs for project **upstack-website**:

- https://upstack-website.web.app
- https://upstack-website.firebaseapp.com

Custom domain (from `environment.prod.ts`): **https://www.upstack.co.ke** (if configured in Firebase Hosting → Custom domains).

---

## If you must keep using faheemshawn@gmail.com on this PC

In [Firebase Console](https://console.firebase.google.com/) → project **upstack-website** → **Project settings** → **Users and permissions** (or Google Cloud IAM):

1. Sign in as **devyomie@gmail.com** (project owner).
2. **Add member**: `faheemshawn@gmail.com`
3. Role: **Firebase Admin** or **Editor** (minimum needed for deploy).

Then on this machine:

```powershell
firebase login:list
firebase projects:list
firebase use upstack-website
firebase deploy
```

---

## If the real project ID is different

If `firebase projects:list` under **devyomie@gmail.com** shows a different ID (not `upstack-website`):

1. Update `.firebaserc` `"default"` to that project ID.
2. Update `src/environments/environment.ts` and `environment.prod.ts` `firebase.projectId` (and related fields from Firebase Console → Project settings → Your apps).
3. Run `firebase use <actual-project-id>` and deploy again.

**Do not** point the repo at **gatepass-management-syst-a177d** unless you intentionally migrate Upstack to that project and replace all Firebase web config values.

---

## Non-interactive / CI deploy (optional)

For GitHub Actions or servers without a browser:

```powershell
firebase login:ci
```

Store the token as a secret (`FIREBASE_TOKEN`), then:

```powershell
$env:FIREBASE_TOKEN = "<token-from-login-ci>"
firebase deploy --only firestore:rules
firebase deploy
```

Or use a Google Cloud service account with Firebase Admin permissions and `GOOGLE_APPLICATION_CREDENTIALS`.

---

## Quick reference commands

```powershell
firebase login:list
firebase projects:list
firebase use upstack-website
firebase deploy --only firestore:rules
npm run build
firebase deploy
```
