# Admin Portal Architecture, Subdomain Routing & Deployment Guide

## 1. Architecture Overview

MY PAIN ZONE® uses a **single Next.js repository** with **two logically separated static builds** that share **one centralized Firebase project and Cloud Firestore database**:

| Target | Domain | Build Output | App Source | Layout & Guard |
|---|---|---|---|---|
| **Public Storefront** | `https://yourdomain.com` | `out/` | `src/app/` | `SiteShell` (Navbar, Footer, Announcement Strip) |
| **Admin Portal** | `https://admin.yourdomain.com` | `admin/out/` | `admin/src/app/` | `AdminShell` + `AdminAuthProvider` (Sidebar, Topbar, Auth Guard) |

### Why Two Separate Static Targets (`out/` & `admin/out/`)?
- **Strict Separation:** Public storefront bundles (`out/`) contain zero admin UI/routes, and `admin/out/` contains zero public storefront routes.
- **Clean Subdomain Root URLs:** On `https://admin.yourdomain.com/`, the Dashboard loads directly at `/`, login at `/login/`, orders at `/orders/`, etc. — avoiding Next.js App Router `/` vs `/admin/` hydration conflicts.
- **100% Modular:** Adding a new admin section only requires registering an entry in [`admin/src/config/modules.ts`](../admin/src/config/modules.ts) and adding a route under `admin/src/app/<module>/page.tsx`.

---

## 2. Centralized Firebase Layer (Zero Duplication)

Both the public site (`src/components/SiteShell.tsx` newsletter form) and the admin portal (`admin/src/app/*`) import from **one single module**: [`src/lib/firebase/`](../src/lib/firebase/index.ts):

- [`src/lib/firebase/config.ts`](../src/lib/firebase/config.ts): Reads `NEXT_PUBLIC_FIREBASE_*` once.
- [`src/lib/firebase/app.ts`](../src/lib/firebase/app.ts): Initializes a single singleton `FirebaseApp` (`getApps().length > 0 ? getApp() : initializeApp(...)`), `Auth`, and `Firestore`.
- [`src/lib/firebase/auth.ts`](../src/lib/firebase/auth.ts): Handles Email/Password + Google sign-in and verifies active admin membership against `admins/{uid}` (or custom claim `admin == true`).
- [`src/lib/firebase/firestore.ts`](../src/lib/firebase/firestore.ts): Shared Firestore collections & CRUD operations (`orders`, `products`, `inquiries`, `site_config`, `audit_logs`).
- [`firestore.rules`](../firestore.rules): Server-enforced Security Rules restricting dashboard collections to active verified admins only.

---

## 3. Hosting & Subdomain Setup

### Option A: Render Web Service (Current Hosting via `server.mjs`)

[`server.mjs`](../server.mjs) inspects `Host` / `X-Forwarded-Host`:
- Requests whose hostname starts with `admin.` (or matches `ADMIN_HOSTS`) are served from **`admin/out/`** with `X-Robots-Tag: noindex, nofollow`.
- Root/public domain requests are served from **`out/`** with `/media/*` hotlink protection enabled.

**Render & DNS Steps:**
1. Set **Build Command** to `npm install && npm run build` (builds both `out/` and `admin/out/`).
2. Set **Start Command** to `npm start` (`node server.mjs`) and **Environment Variables**: `PORT=10000`, `ADMIN_HOSTS=admin.yourdomain.com`, and all `NEXT_PUBLIC_FIREBASE_*` keys.
3. In Render **Settings → Custom Domains**, add both `yourdomain.com` and `admin.yourdomain.com`.
4. In your DNS provider (Cloudflare / Namecheap / GoDaddy), add:
   - `CNAME` `admin` → `<your-render-service>.onrender.com` (and `A`/`CNAME` for `@` / `www` as provided by Render).

---

### Option B: Firebase Hosting Multi-Site (Recommended if Hosting on Firebase)

Because classic Firebase Hosting serves one static directory per site without host-based rewrites, **separate Hosting site targets inside the same Firebase project** are configured in [`firebase.json`](../firebase.json):

- Target `public` → `"public": "out"` (bound to `yourdomain.com`)
- Target `admin` → `"public": "admin/out"` (bound to `admin.yourdomain.com`)

**One-Time Firebase Multi-Site CLI Setup:**
```bash
npx -y firebase-tools@latest login
npx -y firebase-tools@latest use <your-firebase-project-id>

# Create second hosting site in the same project for the admin subdomain
npx -y firebase-tools@latest hosting:sites:create <your-project-id>-admin

# Map both hosting targets to firebase.json targets
npx -y firebase-tools@latest target:apply hosting public <your-project-id>
npx -y firebase-tools@latest target:apply hosting admin <your-project-id>-admin

# Deploy Firestore rules + both Hosting sites
npm run build
npx -y firebase-tools@latest deploy --only firestore:rules,hosting
```
Then connect `yourdomain.com` to the `public` Hosting site and `admin.yourdomain.com` to the `admin` Hosting site in **Firebase Console → Hosting → Add custom domain**, adding the TXT verification and A records shown by Firebase in your DNS provider.

---

## 4. Firebase Auth & First Admin User Setup

1. In **Firebase Console → Authentication → Sign-in method**, enable **Email/Password** (and **Google** if desired).
2. In **Authentication → Settings → Authorized domains**, add:
   - `yourdomain.com`
   - `admin.yourdomain.com`
   - `localhost` (for local testing)
3. Create your admin user in **Authentication → Users** and copy their `UID`.
4. In **Cloud Firestore**, create a document at `admins/<UID>`:
   ```json
   {
     "email": "admin@yourdomain.com",
     "displayName": "Founder",
     "role": "super_admin",
     "active": true,
     "createdAt": "<Server Timestamp>"
   }
   ```
