# Upstack admin setup (devyomie@gmail.com)

Project: **upstack-website**  
Admin UID (in app + Firestore rules): **`n8Bc8t7Ae1dmCE1dkYf8t7gEp2D3`**

---

## 1. Firebase Console — Authentication

1. Open [Firebase Console](https://console.firebase.google.com/) signed in as **devyomie@gmail.com**.
2. Select project **upstack-website**.
3. Go to **Build → Authentication**.
4. Open **Sign-in method** and **enable Email/Password** (Email/Password provider).

## 2. Create or verify the admin user

### Option A — User does not exist yet

1. **Authentication → Users → Add user**
2. Email: **devyomie@gmail.com**
3. Set a password (minimum 6 characters).
4. After creation, open the user row and copy the **User UID**.

### Option B — User already exists

1. **Authentication → Users** → find **devyomie@gmail.com**
2. Copy the **User UID** from the user details.

### Align UID with the app

The app only grants admin access when the signed-in UID equals `adminUid`:

| Location | Field |
|----------|--------|
| `src/environments/environment.ts` | `adminUid` |
| `src/environments/environment.prod.ts` | `adminUid` |
| `firestore.rules` | `isAdmin()` function |

**If the Firebase user UID is `n8Bc8t7Ae1dmCE1dkYf8t7gEp2D3`** — no change needed (already configured).

**If the UID is different** — update all three places above to the UID shown in Firebase Console, then redeploy Firestore rules (step 3).

---

## 3. Deploy Firestore rules

Rules restrict **read** on `contacts` and `page_views` to the admin UID. They must be deployed to project **upstack-website**.

```powershell
cd "c:\Users\Administrator\Desktop\upstack limited\upstack"

# CLI must be logged in as devyomie@gmail.com (or a member with deploy access)
firebase login:list
firebase use upstack-website
firebase deploy --only firestore:rules
```

If the CLI is on the wrong Google account, see [TROUBLESHOOT-FIREBASE.md](./TROUBLESHOOT-FIREBASE.md).

---

## 4. Sign in to the admin portal

1. Run the app locally (`npm start`) or open the deployed site.
2. Go to **`/admin`** (not linked from the public site).
3. Sign in with **devyomie@gmail.com** and the password from step 2.
4. You should land on **`/admin/dashboard`** with contact leads and page views.

### Login error guide

| Message | Action |
|---------|--------|
| Invalid email or password / user not found | Enable Email/Password; add or reset the user in Authentication |
| Not authorized for admin access | User UID ≠ `adminUid` — update env files + `firestore.rules` to match Firebase UID |
| Could not fetch Firestore data | Deploy rules (`firebase deploy --only firestore:rules`) while signed in as project owner |

---

## 5. Quick verification checklist

- [ ] Email/Password enabled in Authentication
- [ ] User **devyomie@gmail.com** exists with known password
- [ ] User UID matches `adminUid` in both environment files and `firestore.rules`
- [ ] Firestore rules deployed to **upstack-website**
- [ ] Login at `/admin` → dashboard shows leads

---

## Reference — current Firebase web config

Configured in `src/environments/environment.ts` and `environment.prod.ts`:

- **projectId:** `upstack-website`
- **authDomain:** `upstack-website.firebaseapp.com`
- **adminUid:** `n8Bc8t7Ae1dmCE1dkYf8t7gEp2D3`
